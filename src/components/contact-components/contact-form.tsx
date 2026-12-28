"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, LoaderCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { contactSchema, ENQUIRY_TYPES, type ContactFormValues } from "@/validations/contact-validation";

const selectClassName =
  "flex h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-cream/50 px-3.5 pr-10 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 aria-invalid:border-destructive md:text-sm";

export function ContactForm() {
  // TODO: replace with useSendEnquiry() (service â†’ hook) once the API has an enquiry endpoint
  const [isSending, setIsSending] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      enquiryType: undefined,
      message: "",
    },
  });

  function onSubmit(values: ContactFormValues) {
    const payload = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone?.trim() || undefined,
      enquiryType: values.enquiryType,
      message: values.message.trim(),
    };

    // Stub per structure.md 9.4: no endpoint yet, so nothing is sent
    setIsSending(true);
    console.log("[contact] enquiry (not sent, no API yet)", payload);
    setTimeout(() => {
      setIsSending(false);
      toast.success("Thanks! Your enquiry has been noted.");
      form.reset();
    }, 600);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full name</FormLabel>
                <FormControl>
                  <Input autoComplete="name" placeholder="Your name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" placeholder="you@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Phone <span className="font-normal text-muted-foreground">(optional)</span>
                </FormLabel>
                <FormControl>
                  <Input type="tel" autoComplete="tel" placeholder="Your phone number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="enquiryType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Enquiry about</FormLabel>
                <div className="relative">
                  <FormControl>
                    <select
                      {...field}
                      value={field.value ?? ""}
                      className={cn(selectClassName, !field.value && "text-muted-foreground")}
                    >
                      <option value="" disabled>
                        Choose one
                      </option>
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type} className="text-ink">
                          {type}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden
                  />
                </div>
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
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea placeholder="Tell us what you're looking for" rows={5} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" size="lg" disabled={isSending} className="w-full sm:w-auto">
          {isSending ? (
            <>
              <LoaderCircle className="size-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send enquiry
              <Send />
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
