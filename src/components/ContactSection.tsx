"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  PhoneCall,
  Send,
  AlertCircle,
  Clock,
  MapPin,
} from "lucide-react";
import {
  BUSINESS,
  LOCATION,
  hasStreetAddress,
  buildWhatsAppUrl,
} from "@/data/business";
import { SERVICES } from "@/data/services";
import { ScrollReveal } from "./ScrollReveal";

const formSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .regex(/^[+\d\s()-]+$/, "Use digits, spaces, +, - or parentheses only."),
  email: z
    .string()
    .trim()
    .max(120)
    .optional()
    .refine(
      (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      "Enter a valid email address, or leave this blank."
    ),
  location: z
    .string()
    .trim()
    .min(2, "Please enter your area, city or PIN code.")
    .max(120),
  service: z.string().min(2, "Please select a service."),
  message: z.string().trim().max(1500).optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactSection() {
  const searchParams = useSearchParams();
  const preselectedSubject = searchParams.get("subject") ?? "";
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    enquiryId?: string;
    errorMsg?: string;
    submittedValues?: FormValues;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      location: "",
      service: SERVICES[0].title,
      message: "",
    },
  });

  useEffect(() => {
    if (!preselectedSubject) return;
    const matchedService = SERVICES.find((s) => s.title === preselectedSubject);
    if (matchedService) {
      setValue("service", matchedService.title);
    } else {
      setValue("message", `Enquiry regarding: ${preselectedSubject}`);
    }
  }, [preselectedSubject, setValue]);

  const onSubmit = async (data: FormValues) => {
    setSubmitState({ status: "submitting" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setSubmitState({
          status: "error",
          errorMsg: json.error || "Unable to submit enquiry. Please call or use WhatsApp.",
        });
        return;
      }
      setSubmitState({
        status: "success",
        enquiryId: json.enquiryId,
        submittedValues: data,
      });
      reset({
        name: "",
        phone: "",
        email: "",
        location: "",
        service: data.service,
        message: "",
      });
    } catch {
      setSubmitState({
        status: "error",
        errorMsg: "Network error while sending enquiry. Please try WhatsApp or call directly.",
      });
    }
  };

  return (
    <section id="contact" className="border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Conversion Column */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-strong)] sm:text-4xl">
                Electrical, CCTV, Solar, RO or Plumbing? Let&apos;s Plan the Right Solution.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                Speak directly with {BUSINESS.name} for installation, maintenance or repair across
                electrical, CCTV surveillance, solar power, RO purifiers and plumbing. Request a
                callback or send your requirements on WhatsApp.
              </p>
            </ScrollReveal>

            <div className="mt-8 space-y-4">
              <a
                href={BUSINESS.phoneHref}
                className="glass-panel flex items-center gap-4 rounded-2xl p-4 transition hover:border-[#B7D7A8]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--forest)] text-[#B7D7A8] dark:bg-[#B7D7A8] dark:text-[#10291D]">
                  <PhoneCall className="h-5 w-5" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[var(--muted)]">
                    Click to Call
                  </span>
                  <span className="font-display text-lg font-bold text-[var(--fg-strong)]">
                    {BUSINESS.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={BUSINESS.emailHref}
                className="glass-panel flex items-center gap-4 rounded-2xl p-4 transition hover:border-[#B7D7A8]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-soft)] text-[var(--forest)] dark:text-[#B7D7A8]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-[var(--muted)]">Email</span>
                  <span className="block truncate font-display text-base font-bold text-[var(--fg-strong)]">
                    {BUSINESS.email}
                  </span>
                </div>
              </a>

              <div className="glass-panel rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-soft)] text-[var(--forest)] dark:text-[#B7D7A8]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="text-xs leading-relaxed text-[var(--muted)]">
                    <span className="block font-semibold text-[var(--fg-strong)]">Working hours</span>
                    {BUSINESS.hours}
                  </div>
                </div>
                <div className="mt-3 flex items-start gap-3 border-t border-[var(--border)] pt-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-soft)] text-[var(--forest)] dark:text-[#B7D7A8]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="text-xs leading-relaxed text-[var(--muted)]">
                    <span className="block font-semibold text-[var(--fg-strong)]">
                      {hasStreetAddress() ? "Workshop address" : "Service area"}
                    </span>
                    {hasStreetAddress()
                      ? [LOCATION.street, LOCATION.locality, LOCATION.region, LOCATION.postalCode]
                          .filter(Boolean)
                          .join(", ")
                      : LOCATION.serviceAreas.length > 0
                        ? LOCATION.serviceAreas.join(", ")
                        : "Serving homes, shops, offices and worksites in the region — share your location for confirmation."}
                  </div>
                </div>
              </div>

              <p className="rounded-2xl border border-[var(--border)] bg-[var(--surface-glass)] px-4 py-3 text-xs leading-relaxed text-[var(--muted)]">
                Share your location and requirement — call, email or WhatsApp — and we will
                arrange a site assessment before quoting.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(
                "Hello Sridhar Electrical Professional Work Shop, I would like to request a quotation for electrical, CCTV, solar, RO or plumbing work."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#183D2B] px-6 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-[#10291D] dark:bg-[#B7D7A8] dark:text-[#10291D] dark:hover:bg-[#E8F2E3]"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp Now
            </a>
          </div>

          {/* Right Form Column */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold text-[var(--fg-strong)]">
              Request a Free Site Survey &amp; Quote
            </h3>
            <p className="mt-1.5 text-sm text-[var(--muted)]">
              Fill in your contact details and service requirement below.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="c-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    {...register("name")}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="c-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    {...register("phone")}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="c-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                  >
                    Email (optional)
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="c-location"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                  >
                    Area / City *
                  </label>
                  <input
                    id="c-location"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Area, town or PIN code"
                    {...register("location")}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
                  />
                  {errors.location && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.location.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="c-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                >
                  Service Required *
                </label>
                <select
                  id="c-service"
                  {...register("service")}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                  <option value="General Enquiry / Multiple Services">
                    General Enquiry / Multiple Services
                  </option>
                </select>
                {errors.service && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.service.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="c-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
                >
                  Project Details / Message
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  placeholder="Tell us about your property type, number of cameras, or electrical requirement..."
                  {...register("message")}
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg-strong)] outline-none focus:border-[#B7D7A8]"
                />
              </div>

              <button
                type="submit"
                disabled={submitState.status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--forest)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--dark-green)] disabled:opacity-60 dark:bg-[#B7D7A8] dark:text-[#10291D] dark:hover:bg-[#E8F2E3] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {submitState.status === "submitting" ? "Submitting Enquiry..." : "Submit Enquiry"}
              </button>

              {submitState.status === "success" && submitState.submittedValues && (
                <div
                  role="status"
                  className="mt-4 rounded-2xl border border-[#8FC07A] bg-[var(--bg-soft)] p-4 text-sm text-[var(--fg-strong)]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3A7550] dark:text-[#B7D7A8]" />
                    <div>
                      <p className="font-semibold">
                        Enquiry recorded ({submitState.enquiryId})
                      </p>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        Want an immediate response? Send these details directly via WhatsApp as
                        well:
                      </p>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Sridhar Electrical,\nName: ${submitState.submittedValues.name}\nPhone: ${submitState.submittedValues.phone}${
                            submitState.submittedValues.email
                              ? `\nEmail: ${submitState.submittedValues.email}`
                              : ""
                          }\nLocation: ${submitState.submittedValues.location}\nService: ${submitState.submittedValues.service}${
                            submitState.submittedValues.message
                              ? `\nDetails: ${submitState.submittedValues.message}`
                              : ""
                          }`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[var(--forest)] px-4 py-2 text-xs font-semibold text-white dark:bg-[#B7D7A8] dark:text-[#10291D]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Send on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {submitState.status === "error" && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-2xl border border-red-400/50 bg-red-50 p-4 text-sm text-red-900 dark:bg-red-950/40 dark:text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{submitState.errorMsg}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
