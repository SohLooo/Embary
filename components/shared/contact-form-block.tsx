"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  organisation: z.string().min(2, "Please enter your organisation."),
  message: z.string().min(20, "Please give a little more context so we can respond usefully.")
});

type FormValues = z.infer<typeof formSchema>;

export function ContactFormBlock() {
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      organisation: "",
      message: ""
    }
  });

  async function onSubmit(values: FormValues) {
    setStatus({ type: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(values)
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message ?? "Something went wrong.");
      }

      setStatus({
        type: "success",
        message:
          payload.message ?? "Thanks. We will review your note and come back with the right next step."
      });
      form.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "We could not send your message right now. Please email hello@embary.com."
      });
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="space-y-5 rounded-[1.75rem] bg-primary p-7 text-primary-foreground md:p-8">
        <p className="eyebrow text-primary-foreground/72">Contact</p>
        <h3 className="text-4xl font-display tracking-[-0.05em] text-primary-foreground">
          Tell us what you need.
        </h3>
        <div className="space-y-4 text-sm text-primary-foreground/80">
          <p>
            Share your goal, timeline, and blockers. We will get back with a clear next step.
          </p>
          <p>
            If email routing is not configured yet, reach us directly at{" "}
            <a className="underline underline-offset-4" href="mailto:hello@embary.com">
              hello@embary.com
            </a>
            .
          </p>
        </div>
      </div>
      <div className="rounded-[1.75rem] border border-border bg-white/88 p-6 shadow-card md:p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full name</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Your name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid gap-5 md:grid-cols-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email address</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" placeholder="you@organisation.com" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="organisation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Organisation</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Organisation name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>How can Embary help?</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Briefly describe the programme, product, or delivery challenge."
                    />
                  </FormControl>
                  <FormDescription>
                    Include enough context for us to respond clearly.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" disabled={form.formState.isSubmitting} className="min-w-44">
                {form.formState.isSubmitting ? "Sending..." : "Send enquiry"}
              </Button>
              {status.message ? (
                <p
                  className={`text-sm ${
                    status.type === "success" ? "text-foreground" : "text-destructive"
                  }`}
                  role={status.type === "error" ? "alert" : "status"}
                >
                  {status.message}
                </p>
              ) : null}
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
