"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";

type Errors = Record<string, string>;

export function BookingForm({ compact = false }: { compact?: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Errors = {};
    const required = ["fullName", "phone", "moveInDate", "roomPreference", "message"];

    required.forEach((field) => {
      if (!String(data.get(field) || "").trim()) nextErrors[field] = "This field is required.";
    });

    if (String(data.get("phone") || "").trim().length < 7) nextErrors.phone = "Enter a valid phone number.";
    if (!data.get("consent")) nextErrors.consent = "Please agree to be contacted by Ambassador Hostel.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSuccess(true);
      form.reset();
    } else {
      setSuccess(false);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Full Name" name="fullName" error={errors.fullName} />
        <Field label="Phone Number" name="phone" type="tel" error={errors.phone} />
        {!compact ? <Field label="WhatsApp Number optional" name="whatsapp" type="tel" /> : null}
        <Field label="Move-in Date" name="moveInDate" type="date" error={errors.moveInDate} />
        <label className="grid gap-2 text-sm font-semibold text-secondary">
          Room Preference
          <select name="roomPreference" className="focus-ring h-12 rounded-md border border-slate-300 px-3">
            <option value="">Select room preference</option>
            <option>Standard Hostel Room</option>
            <option>Shared Room</option>
            <option>Comfortable Room</option>
            <option>Guest Room</option>
          </select>
          {errors.roomPreference ? <span className="text-xs text-red-600">{errors.roomPreference}</span> : null}
        </label>
        <Field label="Duration of Stay optional" name="duration" />
        <label className="grid gap-2 text-sm font-semibold text-secondary md:col-span-2">
          Message
          <textarea name="message" rows={4} className="focus-ring rounded-md border border-slate-300 px-3 py-3" />
          {errors.message ? <span className="text-xs text-red-600">{errors.message}</span> : null}
        </label>
        <label className="flex gap-3 text-sm font-semibold text-secondary md:col-span-2">
          <input name="consent" type="checkbox" className="mt-1 h-4 w-4 accent-accent" />
          I agree to be contacted by Ambassador Hostel about this demo room inquiry.
        </label>
        {errors.consent ? <span className="text-xs text-red-600 md:col-span-2">{errors.consent}</span> : null}
      </div>
      <Button type="submit" className="mt-6 w-full sm:w-auto">
        Submit Inquiry
      </Button>
      {success ? (
        <p className="mt-4 rounded-md bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
          Thank you! Your inquiry has been received. Ambassador Hostel team will contact you soon.
        </p>
      ) : null}
    </form>
  );
}

function Field({ label, name, type = "text", min, error }: { label: string; name: string; type?: string; min?: string; error?: string }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-secondary">
      {label}
      <input name={name} type={type} min={min} className="focus-ring h-12 rounded-md border border-slate-300 px-3" />
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
