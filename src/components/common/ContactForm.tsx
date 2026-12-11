"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { SERVICE_OPTIONS } from "@/constants/navigation";
import { cn } from "@/lib/utils";
import { contactSchema, type ContactFormValues } from "@/schemas/contact.schema";
import { submitContact } from "@/services/contact.service";
import { CaptchaField, type CaptchaHandle, type CaptchaValue } from "./CaptchaField";

type Props = {
  tone?: "dark" | "light";
  size?: "md" | "lg";
  submitLabel?: string;
  className?: string;
};

export function ContactForm({ tone = "light", size = "md", submitLabel = "Submit Enquiry", className }: Props) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("Something went wrong. Please try again.");
  const [captchaValue, setCaptchaValue] = useState<CaptchaValue>({ token: "", answer: "" });
  const captcha = useRef<CaptchaHandle>(null);
  const submissionInProgress = useRef(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", service: "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (submissionInProgress.current) return;
    submissionInProgress.current = true;
    setStatus("idle");
    try {
      await submitContact(values, captchaValue);
      setStatus("success");
      reset();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      setStatus("error");
    } finally {
      // A captcha challenge is single-use: always get a fresh one.
      captcha.current?.reset();
      submissionInProgress.current = false;
    }
  };

  const label = cn("text-[17px] font-medium", tone === "dark" ? "text-white" : "text-plum-soft");
  const required = (
    <span aria-hidden className="text-[#fe4329]">
      {" *"}
    </span>
  );
  const field = cn(
    "w-full rounded-[7px] bg-field px-5 text-[15px] text-black backdrop-blur-[5px] placeholder:text-black/70 outline-none focus:ring-2 focus:ring-brand",
    size === "lg" ? "h-16" : "h-12",
  );
  const errorCls = "text-sm text-red-400";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn("flex flex-col gap-7", className)}>
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="cf-website">Leave this field empty</label>
        <input id="cf-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-name" className={label}>
            Full Name
            {required}
          </label>
          <input id="cf-name" aria-required placeholder="Enter your name" autoComplete="name" className={field} {...register("name")} />
          {errors.name && <p className={errorCls}>{errors.name.message}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="cf-email" className={label}>
            Email Address
            {required}
          </label>
          <input
            id="cf-email"
              aria-required
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            className={field}
            {...register("email")}
          />
          {errors.email && <p className={errorCls}>{errors.email.message}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="cf-phone" className={label}>
            Phone Number
            {required}
          </label>
          <div className={cn("flex items-stretch overflow-hidden rounded-[7px] bg-field backdrop-blur-[5px] focus-within:ring-2 focus-within:ring-brand", size === "lg" ? "h-16" : "h-12")}>
            <span className="grid w-[55px] shrink-0 place-items-center border-r border-white bg-[rgb(236_237_234/0.48)] text-[15px] font-bold text-brand-ink">
              +91
            </span>
            <input
              id="cf-phone"
              aria-required
              type="tel"
              inputMode="tel"
              placeholder="Enter your phone number"
              autoComplete="tel-national"
              className="w-full bg-transparent px-3 text-[15px] text-black outline-none placeholder:text-black/70"
              {...register("phone")}
            />
          </div>
          {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="cf-service" className={label}>
            Service Interested In
            {required}
          </label>
          <div className="relative">
            <select
              id="cf-service"
              aria-required
              className={cn(field, "appearance-none pr-10")}
              defaultValue=""
              {...register("service")}
            >
              <option value="" disabled>
                Select a service
              </option>
              {SERVICE_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-5 size-4 -translate-y-1/2 text-black" />
          </div>
          {errors.service && <p className={errorCls}>{errors.service.message}</p>}
        </div>
      </div>

      <CaptchaField ref={captcha} onChange={setCaptchaValue} inputClassName={field} labelClassName={label} />

      <Button
        type="submit"
        disabled={isSubmitting || !captchaValue.token || captchaValue.answer.trim().length < 5}
        className="w-full"
        size={size === "lg" ? "lg" : "md"}
      >
        {isSubmitting ? "Sending…" : submitLabel}
      </Button>

      <div aria-live="polite">
        {status === "success" && (
          <p className={cn("flex items-center gap-2 text-sm", tone === "dark" ? "text-white" : "text-brand-dark")}>
            <CheckCircle2 className="size-4 text-brand" /> Thanks! Our team will get back to you shortly.
          </p>
        )}
        {status === "error" && <p className={errorCls}>{errorMessage}</p>}
      </div>
    </form>
  );
}
