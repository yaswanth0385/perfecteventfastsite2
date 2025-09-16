"use client";

import React, { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  MessageSquare,
  Phone,
  Mail,
  Calendar,
  MapPin,
  Linkedin,
  Tickets,
  IdCard,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Status = "idle" | "loading" | "success" | "error";

interface ContactPageProps {
  className?: string;
}

const phoneHref = "tel:+1234567890";
const emailHref = "mailto:hello@perfectevents.com";

const required = (v?: string) => v && v.trim().length > 0;

const gradientClass =
  "bg-[linear-gradient(90deg,var(--primary),var(--secondary),var(--accent))]";

export default function ContactPage({ className }: ContactPageProps) {
  return (
    <section
      className={cn(
        "w-full max-w-full bg-background text-foreground",
        "rounded-none",
        className
      )}
      aria-label="Contact and inquiries"
    >
      <Header />

      <div className="grid gap-6 md:gap-8">
        <ContactMethods />

        <Tabs defaultValue="event" className="w-full">
          <TabsList className="flex flex-wrap bg-muted/40">
            <TabsTrigger value="event" className="data-[state=active]:text-foreground">
              <Tickets className="size-4 mr-2" aria-hidden />
              Event inquiry
            </TabsTrigger>
            <TabsTrigger value="general" className="data-[state=active]:text-foreground">
              <MessageSquare className="size-4 mr-2" aria-hidden />
              General questions
            </TabsTrigger>
            <TabsTrigger value="quote" className="data-[state=active]:text-foreground">
              <IdCard className="size-4 mr-2" aria-hidden />
              Service quote
            </TabsTrigger>
            <TabsTrigger value="partner" className="data-[state=active]:text-foreground">
              <Linkedin className="size-4 mr-2" aria-hidden />
              Partnerships
            </TabsTrigger>
          </TabsList>

          <TabsContent value="event" className="mt-4">
            <EventInquiryForm />
          </TabsContent>

          <TabsContent value="general" className="mt-4">
            <GeneralContactForm />
          </TabsContent>

          <TabsContent value="quote" className="mt-4">
            <QuoteForm />
          </TabsContent>

          <TabsContent value="partner" className="mt-4">
            <PartnershipForm />
          </TabsContent>
        </Tabs>

        <InfoAndLocations />
      </div>
    </section>
  );
}

function Header() {
  return (
    <div className="w-full">
      <div className="mb-3">
        <span
          className={cn(
            "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
            "bg-muted text-muted-foreground ring-1 ring-inset ring-border"
          )}
        >
          We'd love to hear from you
        </span>
      </div>
      <h2 className={cn("text-2xl sm:text-3xl md:text-4xl font-bold leading-tight", "text-primary")}>
        Contact Perfect Event Management
      </h2>
      <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-prose">
        Tell us about your event or get answers fast. Our team responds within one business day.
      </p>
    </div>
  );
}

function ContactMethods() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card className="rounded-3xl bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Call us</CardTitle>
        </CardHeader>
        <CardContent className="flex items-start gap-3">
          <div
            className={cn(
              "size-10 shrink-0 rounded-md flex items-center justify-center",
              gradientClass,
              "text-primary-foreground"
            )}
            aria-hidden
          >
            <Phone className="size-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm text-muted-foreground">Mon–Fri, 9am–6pm</div>
            <a
              href={phoneHref}
              className="text-sm font-semibold hover:underline break-words"
            >
              +1 (234) 567-890
            </a>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Email</CardTitle>
        </CardHeader>
        <CardContent className="flex items-start gap-3">
          <div
            className={cn(
              "size-10 shrink-0 rounded-md flex items-center justify-center",
              gradientClass,
              "text-primary-foreground"
            )}
            aria-hidden
          >
            <Mail className="size-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm text-muted-foreground">We reply within 24h</div>
            <a
              href={emailHref}
              className="text-sm font-semibold hover:underline break-words"
            >
              hello@perfectevents.com
            </a>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Schedule</CardTitle>
        </CardHeader>
        <CardContent className="flex items-start gap-3">
          <div
            className={cn(
              "size-10 shrink-0 rounded-md flex items-center justify-center",
              gradientClass,
              "text-primary-foreground"
            )}
            aria-hidden
          >
            <Calendar className="size-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm text-muted-foreground">Book a call</div>
            <button
              type="button"
              className={cn(
                "text-sm font-semibold underline decoration-transparent hover:decoration-foreground",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              )}
              onClick={() =>
                toast.info("Scheduling coming soon. Please call or email in the meantime.")
              }
            >
              Request a time
            </button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-3xl bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Follow</CardTitle>
        </CardHeader>
        <CardContent className="flex items-start gap-3">
          <div
            className={cn(
              "size-10 shrink-0 rounded-md flex items-center justify-center",
              gradientClass,
              "text-primary-foreground"
            )}
            aria-hidden
          >
            <Linkedin className="size-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm text-muted-foreground">Updates & tips</div>
            <div className="grid gap-1">
              <a
                href="https://wa.me/c/917842839103"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold hover:underline"
              >
                WhatsApp Business
              </a>
              <a
                href="https://www.instagram.com/perfecteventmanagement14/profilecard/?igsh=OGhyeXc5dHdjMm90"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold hover:underline"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/anand.nandu.378?mibextid=ZbWKwL"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold hover:underline"
              >
                Facebook
              </a>
              <a
                href="https://www.youtube.com/@perfecteventmanagement5144"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold hover:underline"
              >
                YouTube
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function EventInquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    date: "",
    guests: "",
    budget: "",
    location: "",
    details: "",
  });

  const disabled = status === "loading";

  const onChange =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((s) => ({ ...s, [k]: e.target.value }));

  const validate = useCallback(() => {
    const next: Record<string, string> = {};
    if (!required(form.name)) next.name = "Your name is required.";
    if (!required(form.email) || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Valid email is required.";
    if (!required(form.eventType)) next.eventType = "Please select an event type.";
    if (!required(form.date)) next.date = "Please select an event date.";
    if (!required(form.guests) || Number(form.guests) <= 0) next.guests = "Please enter guest count.";
    if (!required(form.budget)) next.budget = "Please select a budget range.";
    if (!required(form.details) || form.details.trim().length < 10) next.details = "Please add more details (min 10 chars).";
    return next;
  }, [form]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (disabled) return;
      const next = validate();
      setErrors(next);
      if (Object.keys(next).length > 0) {
        toast.error("Please fix the highlighted fields.");
        return;
      }
      setStatus("loading");
      try {
        await new Promise((res) => setTimeout(res, 1200));
        setStatus("success");
        toast.success("Thanks! Your event inquiry has been sent.");
        setForm({
          name: "",
          email: "",
          phone: "",
          eventType: "",
          date: "",
          guests: "",
          budget: "",
          location: "",
          details: "",
        });
      } catch {
        setStatus("error");
        toast.error("Something went wrong. Please try again.");
      } finally {
        setTimeout(() => setStatus("idle"), 600);
      }
    },
    [disabled, validate]
  );

  const eventTypes = useMemo(
    () => [
      { label: "Wedding", value: "wedding" },
      { label: "Corporate", value: "corporate" },
      { label: "Birthday", value: "birthday" },
      { label: "Conference", value: "conference" },
      { label: "Fundraiser", value: "fundraiser" },
      { label: "Other", value: "other" },
    ],
    []
  );

  const budgets = useMemo(
    () => [
      { label: "Under $5k", value: "under-5k" },
      { label: "$5k – $10k", value: "5-10k" },
      { label: "$10k – $25k", value: "10-25k" },
      { label: "$25k – $50k", value: "25-50k" },
      { label: "$50k+", value: "50k-plus" },
    ],
    []
  );

  return (
    <Card className="rounded-3xl bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg md:text-xl">Tell us about your event</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" htmlFor="event-name" error={errors.name}>
              <Input
                id="event-name"
                placeholder="Your full name"
                value={form.name}
                onChange={onChange("name")}
                required
                aria-invalid={!!errors.name}
                className="bg-input"
              />
            </Field>
            <Field label="Email" htmlFor="event-email" error={errors.email}>
              <Input
                id="event-email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={onChange("email")}
                required
                aria-invalid={!!errors.email}
                className="bg-input"
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Phone (optional)" htmlFor="event-phone">
              <Input
                id="event-phone"
                type="tel"
                placeholder="+1 555 000 0000"
                value={form.phone}
                onChange={onChange("phone")}
                className="bg-input"
              />
            </Field>

            <div className="grid gap-2">
              <Label htmlFor="event-type">Event type</Label>
              <Select
                onValueChange={(v) => setForm((s) => ({ ...s, eventType: v }))}
              >
                <SelectTrigger id="event-type" className={cn(errors.eventType && "ring-1 ring-destructive")}>
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.eventType && (
                <InlineError message={errors.eventType} />
              )}
            </div>

            <Field label="Event date" htmlFor="event-date" error={errors.date}>
              <div className="relative">
                <Input
                  id="event-date"
                  type="date"
                  value={form.date}
                  onChange={onChange("date")}
                  required
                  aria-invalid={!!errors.date}
                  className="bg-input pr-10"
                />
                <Calendar
                  className="size-4 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
              </div>
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Guest count" htmlFor="event-guests" error={errors.guests}>
              <Input
                id="event-guests"
                type="number"
                min={1}
                placeholder="e.g., 150"
                value={form.guests}
                onChange={onChange("guests")}
                required
                aria-invalid={!!errors.guests}
                className="bg-input"
              />
            </Field>

            <div className="grid gap-2">
              <Label htmlFor="event-budget">Budget range</Label>
              <Select onValueChange={(v) => setForm((s) => ({ ...s, budget: v }))}>
                <SelectTrigger id="event-budget" className={cn(errors.budget && "ring-1 ring-destructive")}>
                  <SelectValue placeholder="Select budget" />
                </SelectTrigger>
                <SelectContent>
                  {budgets.map((b) => (
                    <SelectItem key={b.value} value={b.value}>
                      {b.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.budget && <InlineError message={errors.budget} />}
            </div>

            <Field label="Location (city/venue)" htmlFor="event-location">
              <Input
                id="event-location"
                placeholder="City or venue"
                value={form.location}
                onChange={onChange("location")}
                className="bg-input"
              />
            </Field>
          </div>

          <Field label="Event details" htmlFor="event-details" error={errors.details}>
            <Textarea
              id="event-details"
              placeholder="Describe your vision, theme, services needed (planning, decor, AV, catering), timing, special requirements..."
              value={form.details}
              onChange={onChange("details")}
              required
              aria-invalid={!!errors.details}
              className="bg-input min-h-28 resize-y"
            />
          </Field>

          <div className="flex items-center justify-between gap-3">
            <div className="text-xs text-muted-foreground">
              By submitting, you agree to our terms and privacy policy.
            </div>
            <Button
              type="submit"
              disabled={disabled}
              className={cn(
                "text-primary-foreground font-semibold",
                gradientClass,
                "hover:opacity-90 transition-opacity"
              )}
            >
              {status === "loading" ? "Sending..." : "Send event inquiry"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function GeneralContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const onChange =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((s) => ({ ...s, [k]: e.target.value }));

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!required(form.name)) next.name = "Your name is required.";
    if (!required(form.email) || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Valid email is required.";
    if (!required(form.message)) next.message = "Please enter a message.";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setStatus("loading");
    try {
      await new Promise((r) => setTimeout(r, 900));
      toast.success("Message sent! We'll get back to you shortly.");
      setForm({ name: "", email: "", message: "" });
      setStatus("success");
    } catch {
      setStatus("error");
      toast.error("Unable to send. Please try again.");
    } finally {
      setTimeout(() => setStatus("idle"), 500);
    }
  };

  return (
    <Card className="rounded-3xl bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg">General questions</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handle} noValidate className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" htmlFor="general-name" error={errors.name}>
              <Input
                id="general-name"
                placeholder="Your full name"
                value={form.name}
                onChange={onChange("name")}
                required
                aria-invalid={!!errors.name}
                className="bg-input"
              />
            </Field>
            <Field label="Email" htmlFor="general-email" error={errors.email}>
              <Input
                id="general-email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={onChange("email")}
                required
                aria-invalid={!!errors.email}
                className="bg-input"
              />
            </Field>
          </div>
          <Field label="Message" htmlFor="general-message" error={errors.message}>
            <Textarea
              id="general-message"
              placeholder="How can we help?"
              value={form.message}
              onChange={onChange("message")}
              required
              aria-invalid={!!errors.message}
              className="bg-input min-h-28 resize-y"
            />
          </Field>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => (window.location.href = emailHref)}
              className={cn(
                "text-xs underline decoration-transparent hover:decoration-foreground",
                "text-muted-foreground"
              )}
            >
              Or email us directly
            </button>
            <Button
              type="submit"
              disabled={status === "loading"}
              className={cn("text-primary-foreground font-semibold", gradientClass, "hover:opacity-90")}
            >
              {status === "loading" ? "Sending..." : "Send message"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    date: "",
    notes: "",
  });

  const onChange =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((s) => ({ ...s, [k]: e.target.value }));

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!required(form.name)) next.name = "Your name is required.";
    if (!required(form.email) || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Valid email is required.";
    if (!required(form.service)) next.service = "Please select a service.";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setStatus("loading");
    try {
      await new Promise((r) => setTimeout(r, 1000));
      toast.success("Quote request received!");
      setForm({ name: "", email: "", service: "", date: "", notes: "" });
      setStatus("success");
    } catch {
      setStatus("error");
      toast.error("Unable to submit. Please try again.");
    } finally {
      setTimeout(() => setStatus("idle"), 600);
    }
  };

  return (
    <Card className="rounded-3xl bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg">Request a service quote</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handle} noValidate className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" htmlFor="quote-name" error={errors.name}>
              <Input
                id="quote-name"
                placeholder="Your full name"
                value={form.name}
                onChange={onChange("name")}
                required
                aria-invalid={!!errors.name}
                className="bg-input"
              />
            </Field>
            <Field label="Email" htmlFor="quote-email" error={errors.email}>
              <Input
                id="quote-email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={onChange("email")}
                required
                aria-invalid={!!errors.email}
                className="bg-input"
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="grid gap-2">
              <Label htmlFor="quote-service">Service</Label>
              <Select onValueChange={(v) => setForm((s) => ({ ...s, service: v }))}>
                <SelectTrigger id="quote-service" className={cn(errors.service && "ring-1 ring-destructive")}>
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full-planning">Full planning</SelectItem>
                  <SelectItem value="day-of-coordination">Day-of coordination</SelectItem>
                  <SelectItem value="design-decor">Design & decor</SelectItem>
                  <SelectItem value="av-production">AV & production</SelectItem>
                  <SelectItem value="catering">Catering</SelectItem>
                </SelectContent>
              </Select>
              {errors.service && <InlineError message={errors.service} />}
            </div>

            <Field label="Target date (optional)" htmlFor="quote-date">
              <Input
                id="quote-date"
                type="date"
                value={form.date}
                onChange={onChange("date")}
                className="bg-input"
              />
            </Field>

            <div className="hidden sm:block" />
          </div>

          <Field label="Notes (optional)" htmlFor="quote-notes">
            <Textarea
              id="quote-notes"
              placeholder="Share specifics, goals, or constraints..."
              value={form.notes}
              onChange={onChange("notes")}
              className="bg-input min-h-24 resize-y"
            />
          </Field>

          <div className="flex items-center justify-end">
            <Button
              type="submit"
              disabled={status === "loading"}
              className={cn("text-primary-foreground font-semibold", gradientClass, "hover:opacity-90")}
            >
              {status === "loading" ? "Submitting..." : "Request quote"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function PartnershipForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    company: "",
    contact: "",
    email: "",
    partnershipType: "",
    message: "",
  });

  const onChange =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((s) => ({ ...s, [k]: e.target.value }));

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!required(form.company)) next.company = "Company name is required.";
    if (!required(form.contact)) next.contact = "Contact person is required.";
    if (!required(form.email) || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Valid email is required.";
    if (!required(form.partnershipType)) next.partnershipType = "Please choose a type.";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setStatus("loading");
    try {
      await new Promise((r) => setTimeout(r, 1000));
      toast.success("Partnership inquiry sent!");
      setForm({ company: "", contact: "", email: "", partnershipType: "", message: "" });
      setStatus("success");
    } catch {
      setStatus("error");
      toast.error("Unable to submit. Please try again.");
    } finally {
      setTimeout(() => setStatus("idle"), 500);
    }
  };

  return (
    <Card className="rounded-3xl bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg">Partnership opportunities</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handle} noValidate className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Company" htmlFor="partner-company" error={errors.company}>
              <Input
                id="partner-company"
                placeholder="Organization name"
                value={form.company}
                onChange={onChange("company")}
                required
                aria-invalid={!!errors.company}
                className="bg-input"
              />
            </Field>
            <Field label="Contact person" htmlFor="partner-contact" error={errors.contact}>
              <Input
                id="partner-contact"
                placeholder="Full name"
                value={form.contact}
                onChange={onChange("contact")}
                required
                aria-invalid={!!errors.contact}
                className="bg-input"
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Email" htmlFor="partner-email" error={errors.email}>
              <Input
                id="partner-email"
                type="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={onChange("email")}
                required
                aria-invalid={!!errors.email}
                className="bg-input"
              />
            </Field>
            <div className="grid gap-2">
              <Label htmlFor="partner-type">Partnership type</Label>
              <Select
                onValueChange={(v) => setForm((s) => ({ ...s, partnershipType: v }))}
              >
                <SelectTrigger id="partner-type" className={cn(errors.partnershipType && "ring-1 ring-destructive")}>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vendor">Vendor</SelectItem>
                  <SelectItem value="sponsor">Sponsor</SelectItem>
                  <SelectItem value="venue">Venue</SelectItem>
                  <SelectItem value="agency">Agency</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              {errors.partnershipType && <InlineError message={errors.partnershipType} />}
            </div>
            <div className="hidden sm:block" />
          </div>

          <Field label="Message (optional)" htmlFor="partner-message">
            <Textarea
              id="partner-message"
              placeholder="Share your proposal or collaboration idea..."
              value={form.message}
              onChange={onChange("message")}
              className="bg-input min-h-24 resize-y"
            />
          </Field>

          <div className="flex items-center justify-end">
            <Button
              type="submit"
              disabled={status === "loading"}
              className={cn("text-primary-foreground font-semibold", gradientClass, "hover:opacity-90")}
            >
              {status === "loading" ? "Submitting..." : "Send partnership inquiry"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function InfoAndLocations() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="rounded-3xl bg-card border-border lg:col-span-1">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Company information</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-1">
            <div className="text-sm text-muted-foreground">Business hours</div>
            <ul className="text-sm">
              <li className="flex justify-between gap-4"><span>Mon–Fri</span><span className="text-muted-foreground">9:00am – 6:00pm</span></li>
              <li className="flex justify-between gap-4"><span>Saturday</span><span className="text-muted-foreground">10:00am – 2:00pm</span></li>
              <li className="flex justify-between gap-4"><span>Sunday</span><span className="text-muted-foreground">Closed</span></li>
            </ul>
          </div>

          <Separator className="bg-border" />

          <div className="grid gap-2">
            <a href={phoneHref} className="inline-flex items-center gap-2 text-sm hover:underline">
              <Phone className="size-4" aria-hidden />
              +1 (234) 567-890
            </a>
            <a href={emailHref} className="inline-flex items-center gap-2 text-sm hover:underline break-words">
              <Mail className="size-4" aria-hidden />
              hello@perfectevents.com
            </a>
          </div>

          <Separator className="bg-border" />

          <div className="grid gap-2">
            <a
              href="https://wa.me/c/917842839103"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm hover:underline"
            >
              WhatsApp Business
            </a>
            <a
              href="https://www.instagram.com/perfecteventmanagement14/profilecard/?igsh=OGhyeXc5dHdjMm90"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm hover:underline"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/anand.nandu.378?mibextid=ZbWKwL"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm hover:underline"
            >
              Facebook
            </a>
            <a
              href="https://www.youtube.com/@perfecteventmanagement5144"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm hover:underline"
            >
              YouTube
            </a>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:col-span-2">
        <OfficeCard
          title="Head Office — New York"
          address="123 5th Ave, New York, NY 10011"
          mapSrc="https://www.google.com/maps?q=123+5th+Ave,+New+York,+NY+10011&output=embed"
        />
        <OfficeCard
          title="West Coast — San Francisco"
          address="456 Market St, San Francisco, CA 94105"
          mapSrc="https://www.google.com/maps?q=456+Market+St,+San+Francisco,+CA+94105&output=embed"
        />
      </div>
    </div>
  );
}

function OfficeCard({
  title,
  address,
  mapSrc,
}: {
  title: string;
  address: string;
  mapSrc: string;
}) {
  return (
    <Card className="rounded-3xl bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <MapPin className="size-4" aria-hidden />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="text-sm text-muted-foreground">{address}</div>
        <div className="relative rounded-3xl overflow-hidden ring-1 ring-inset ring-border">
          <iframe
            title={`Map of ${title}`}
            src={mapSrc}
            loading="lazy"
            className="w-full h-56 md:h-64"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </CardContent>
    </Card>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error ? <InlineError message={error} /> : null}
    </div>
  );
}

function InlineError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      aria-live="polite"
      className="text-xs text-destructive"
    >
      {message}
    </div>
  );
}