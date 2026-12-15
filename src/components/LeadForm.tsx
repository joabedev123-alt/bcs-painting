"use client";

import { useState, type FormEvent } from "react";
import { publishedServices } from "@/content/catalog";
import type { Copy } from "@/content/copy";
import { site, type Locale } from "@/content/site";
import { Icon } from "@/components/Icon";

type FormCopy = Copy["form"];

type LeadFields = {
  name: string;
  phone: string;
  address: string;
  service: string;
};

function emptyLead(service = ""): LeadFields {
  return { name: "", phone: "", address: "", service };
}

function buildMessage(fields: LeadFields, locale: Locale, labels: FormCopy) {
  const serviceLabel =
    publishedServices.find((item) => item.id === fields.service)?.nav[locale] ?? fields.service;
  return [
    labels.leadSubject,
    "",
    `${labels.name}: ${fields.name}`,
    `${labels.phone}: ${fields.phone}`,
    `${labels.address}: ${fields.address}`,
    `${labels.service}: ${serviceLabel}`,
  ].join("\n");
}

export function LeadForm({
  locale,
  labels,
  initialServiceId,
}: {
  locale: Locale;
  labels: FormCopy;
  initialServiceId?: string;
}) {
  const [fields, setFields] = useState<LeadFields>(() => emptyLead(initialServiceId ?? ""));
  const [errors, setErrors] = useState<Partial<Record<keyof LeadFields, string>>>({});
  const [hint, setHint] = useState("");

  function update(key: keyof LeadFields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function validate() {
    const next: Partial<Record<keyof LeadFields, string>> = {};
    if (!fields.name.trim()) next.name = labels.errors.required;
    if (!fields.phone.trim()) next.phone = labels.errors.required;
    if (!fields.address.trim()) next.address = labels.errors.required;
    if (!fields.service) next.service = labels.errors.required;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function send(channel: "email" | "sms") {
    setHint("");
    if (!validate()) return;

    const body = buildMessage(fields, locale, labels);
    const subject = labels.leadSubject;

    if (channel === "email") {
      const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      setHint(labels.emailOpened);
      return;
    }

    const href = `${site.phoneSms}?body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setHint(labels.smsOpened);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send("email");
  }

  return (
    <form className="estimate-form lead-form" onSubmit={onSubmit} noValidate>
      <p className="required-note">{labels.requiredNote}</p>
      <p className="form-intro">{labels.leadIntro}</p>

      <div className="field">
        <label htmlFor="lead-name">
          {labels.name} <span aria-hidden="true">*</span>
        </label>
        <input
          id="lead-name"
          name="name"
          type="text"
          autoComplete="name"
          value={fields.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "lead-name-error" : undefined}
          onChange={(event) => update("name", event.target.value)}
        />
        {errors.name ? (
          <p id="lead-name-error" className="field-error">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="lead-phone">
          {labels.phone} <span aria-hidden="true">*</span>
        </label>
        <input
          id="lead-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={fields.phone}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "lead-phone-error" : undefined}
          onChange={(event) => update("phone", event.target.value)}
        />
        {errors.phone ? (
          <p id="lead-phone-error" className="field-error">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="lead-address">
          {labels.address} <span aria-hidden="true">*</span>
        </label>
        <input
          id="lead-address"
          name="address"
          type="text"
          autoComplete="street-address"
          value={fields.address}
          aria-invalid={Boolean(errors.address)}
          aria-describedby={errors.address ? "lead-address-error" : undefined}
          onChange={(event) => update("address", event.target.value)}
        />
        {errors.address ? (
          <p id="lead-address-error" className="field-error">
            {errors.address}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="lead-service">
          {labels.service} <span aria-hidden="true">*</span>
        </label>
        <select
          id="lead-service"
          name="service"
          value={fields.service}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "lead-service-error" : undefined}
          onChange={(event) => update("service", event.target.value)}
        >
          <option value="">{labels.choose}</option>
          {publishedServices.map((service) => (
            <option key={service.id} value={service.id}>
              {service.nav[locale]}
            </option>
          ))}
        </select>
        {errors.service ? (
          <p id="lead-service-error" className="field-error">
            {errors.service}
          </p>
        ) : null}
      </div>

      <div className="lead-actions">
        <button className="btn btn-primary" type="submit">
          <Icon name="envelope" />
          {labels.sendEmail}
        </button>
        <button className="btn btn-secondary" type="button" onClick={() => send("sms")}>
          <Icon name="chat-dots" />
          {labels.sendSms}
        </button>
      </div>

      {hint ? (
        <p className="field-hint" role="status">
          {hint}
        </p>
      ) : null}
    </form>
  );
}
