"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

export function QuickBooking() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fullName = String(data.get("fullName") || "");
    const phone = String(data.get("phone") || "");
    const moveInDate = String(data.get("moveInDate") || "");

    if (!fullName.trim() || phone.trim().length < 7 || !moveInDate || !data.get("roomPreference")) {
      setSuccess(false);
      setError("Please enter your name, phone number, move-in date, and room preference.");
      return;
    }

    setError("");
    setSuccess(true);
    event.currentTarget.reset();
  }

  return (
    <Container className="relative z-10 -mt-24">
      <form onSubmit={onSubmit} className="rounded-lg border border-slate-200 bg-white p-5 shadow-lift">
        <div className="mb-4 flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-cream text-secondary">
            <Icon name="CalendarCheck" className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-primary">Quick Room Inquiry</h2>
            <p className="text-sm text-muted">Frontend demo inquiry form. Ambassador Hostel team confirms final availability.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          <Field label="Full Name" name="fullName" type="text" />
          <Field label="Phone Number" name="phone" type="tel" />
          <Field label="Move-in Date" name="moveInDate" type="date" />
          <label className="grid gap-2 text-sm font-semibold text-secondary">
            Room Preference
            <select name="roomPreference" className="focus-ring h-12 rounded-md border border-slate-300 px-3 text-sm">
              <option value="">Select</option>
              <option>Standard Hostel Room</option>
              <option>Shared Room</option>
              <option>Comfortable Room</option>
              <option>Guest Room</option>
            </select>
          </label>
          <Field label="Stay Duration" name="stayDuration" type="text" />
          <label className="grid gap-2 text-sm font-semibold text-secondary">
            Message
            <input name="message" className="focus-ring h-12 rounded-md border border-slate-300 px-3 text-sm" />
          </label>
          <Button type="submit" className="self-end lg:col-start-6">
            Submit Inquiry
          </Button>
        </div>
        {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}
        {success ? (
          <p className="mt-4 rounded-md bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
            Thank you! Your inquiry has been received. Ambassador Hostel team will contact you soon.
          </p>
        ) : null}
      </form>
    </Container>
  );
}

function Field(props: { label: string; name: string; type: string; min?: string }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-secondary">
      {props.label}
      <input {...props} className="focus-ring h-12 rounded-md border border-slate-300 px-3 text-sm" />
    </label>
  );
}
