"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { requestDemo } from "@/app/contact/actions";
import { demoSchema, interests, sizes, type DemoRequest } from "@/lib/demoSchema";

const fields = [
  { name: "name", label: "Full name", type: "text", auto: "name" },
  { name: "email", label: "Business email", type: "email", auto: "email" },
  { name: "company", label: "Company name", type: "text", auto: "organization" },
] as const;

const selects = [
  { name: "size", label: "Company size", options: sizes },
  { name: "interest", label: "Area of interest", options: interests },
] as const;

const input = "mt-1 w-full rounded-lg border border-white/20 bg-navy px-4 py-3";

export default function DemoForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DemoRequest>({ resolver: zodResolver(demoSchema) });

  const submit = handleSubmit(async (data) => {
    try {
      const res = await requestDemo(data);
      setStatus(res.ok ? "sent" : "failed");
      if (res.ok) track("generate_lead", { company_size: data.size, interest: data.interest });
    } catch {
      setStatus("failed");
    }
  });

  if (status === "sent") {
    return <p role="status" className="rounded-xl border border-teal/50 p-6 text-teal">Thanks. Your demo request went through.</p>;
  }

  const error = (key: keyof DemoRequest) =>
    errors[key] && (
      <span id={`${key}-error`} className="mt-1 block text-sm text-red-400">{errors[key]?.message}</span>
    );
  const aria = (key: keyof DemoRequest) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {fields.map((f) => (
        <label key={f.name} className="block text-sm">
          {f.label}
          <input type={f.type} autoComplete={f.auto} className={input} {...aria(f.name)} {...register(f.name)} />
          {error(f.name)}
        </label>
      ))}
      {selects.map((s) => (
        <label key={s.name} className="block text-sm">
          {s.label}
          <select defaultValue="" className={input} {...aria(s.name)} {...register(s.name)}>
            <option value="" disabled>Select one</option>
            {s.options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {error(s.name)}
        </label>
      ))}
      <label className="block text-sm">
        Message (optional)
        <textarea rows={4} className={input} {...aria("message")} {...register("message")} />
        {error("message")}
      </label>
      {status === "failed" && <p role="alert" className="text-red-400">That didn’t send. Please try again.</p>}
      <button disabled={isSubmitting} className="w-full rounded-lg bg-blue py-3 font-semibold text-white disabled:opacity-60">
        {isSubmitting ? "Sending…" : "Book a Demo"}
      </button>
      <p className="text-xs text-muted">Portfolio demo: your name, email and message are checked but not saved.</p>
    </form>
  );
}
