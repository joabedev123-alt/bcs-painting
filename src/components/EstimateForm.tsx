"use client";

import { useState, type FormEvent } from "react";
import { publishedServices } from "@/content/catalog";
import type { Copy } from "@/content/copy";
import type { Locale } from "@/content/site";
import {
  emptyEstimate,
  validateEstimate,
  type EstimatePayload,
  type FieldErrors,
  type FieldKey,
} from "@/lib/estimate";

type FormCopy = Copy["form"];

export function EstimateForm({
  locale,
  labels,
  initialServiceId,
}: {
  locale: Locale;
  labels: FormCopy;
  initialServiceId?: string;
}) {
  const [fields, setFields] = useState<EstimatePayload>(() =>
    emptyEstimate(locale, initialServiceId ?? ""),
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");

  function update(key: keyof EstimatePayload, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function messageFor(key: FieldKey) {
    const code = errors[key];
    if (!code) return "";
    if (key === "contact" && code === "required") return labels.contactRequired;
    return labels.errors[code];
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const result = validateEstimate(fields);
    if (!result.ok) {
      setErrors(result.fields);
      setStatus("error");
      setFormError(labels.errorSummary);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fields?: FieldErrors;
      };
      if (response.ok && data.ok) {
        setStatus("success");
        setFields(emptyEstimate(locale, initialServiceId ?? ""));
        return;
      }
      if (data.fields) setErrors(data.fields);
      setStatus("error");
      if (data.error === "rate_limited") setFormError(labels.rateError);
      else if (data.error === "unavailable") setFormError(labels.unavailable);
      else if (data.error === "validation") setFormError(labels.errorSummary);
      else setFormError(labels.sendError);
    } catch {
      setStatus("error");
      setFormError(labels.sendError);
    }
  }

  if (status === "success") {
    return (
      <div className="panel success-panel" role="status">
        <h2>{labels.successTitle}</h2>
        <p>{labels.successBody}</p>
        <button type="button" className="btn btn-secondary" onClick={() => setStatus("idle")}>
          {labels.another}
        </button>
      </div>
    );
  }

  const emailRequired = fields.preference === "email";
  const phoneRequired = fields.preference === "call" || fields.preference === "sms";

  return (
    <form className="estimate-form" onSubmit={onSubmit} noValidate aria-busy={status === "sending"}>
      <p className="required-note">{labels.requiredNote}</p>
      {formError ? (
        <p className="form-alert" role="alert">
          {formError}
        </p>
      ) : null}

      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={fields.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </label>
      </div>

      <Field
        id="estimate-name"
        label={labels.name}
        required
        error={messageFor("name")}
        value={fields.name}
        onChange={(value) => update("name", value)}
        autoComplete="name"
      />

      <div className="field-row">
        <Field
          id="estimate-email"
          label={labels.email}
          type="email"
          required={emailRequired}
          optionalLabel={labels.optional}
          error={messageFor("email")}
          value={fields.email}
          onChange={(value) => update("email", value)}
          autoComplete="email"
        />
        <Field
          id="estimate-phone"
          label={labels.phone}
          type="tel"
          required={phoneRequired}
          optionalLabel={labels.optional}
          error={messageFor("phone")}
          value={fields.phone}
          onChange={(value) => update("phone", value)}
          autoComplete="tel"
        />
      </div>
      {errors.contact ? (
        <p className="field-error" role="alert">
          {messageFor("contact")}
        </p>
      ) : null}

      <div className="field">
        <label htmlFor="estimate-preference">
          {labels.preference} <span aria-hidden="true">*</span>
        </label>
        <select
          id="estimate-preference"
          name="preference"
          value={fields.preference}
          aria-invalid={Boolean(errors.preference)}
          aria-describedby={errors.preference ? "estimate-preference-error" : undefined}
          onChange={(event) => update("preference", event.target.value)}
        >
          <option value="">{labels.choose}</option>
          <option value="call">{labels.call}</option>
          <option value="sms">{labels.sms}</option>
          <option value="email">{labels.emailPref}</option>
        </select>
        {errors.preference ? (
          <p id="estimate-preference-error" className="field-error">
            {messageFor("preference")}
          </p>
        ) : null}
      </div>

      <Field
        id="estimate-city"
        label={labels.city}
        required
        error={messageFor("city")}
        value={fields.city}
        onChange={(value) => update("city", value)}
        autoComplete="address-level2"
      />

      <div className="field">
        <label htmlFor="estimate-property">
          {labels.property} <span aria-hidden="true">*</span>
        </label>
        <select
          id="estimate-property"
          name="propertyType"
          value={fields.propertyType}
          aria-invalid={Boolean(errors.propertyType)}
          aria-describedby={errors.propertyType ? "estimate-property-error" : undefined}
          onChange={(event) => update("propertyType", event.target.value)}
        >
          <option value="">{labels.choose}</option>
          <option value="residential">{labels.residential}</option>
          <option value="commercial">{labels.commercial}</option>
        </select>
        {errors.propertyType ? (
          <p id="estimate-property-error" className="field-error">
            {messageFor("propertyType")}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="estimate-service">
          {labels.service} <span aria-hidden="true">*</span>
        </label>
        <select
          id="estimate-service"
          name="service"
          value={fields.service}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "estimate-service-error" : undefined}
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
          <p id="estimate-service-error" className="field-error">
            {messageFor("service")}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="estimate-message">
          {labels.message} <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="estimate-message"
          name="message"
          rows={6}
          required
          value={fields.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "estimate-message-error estimate-message-hint" : "estimate-message-hint"}
          onChange={(event) => update("message", event.target.value)}
        />
        <p id="estimate-message-hint" className="field-hint">
          {labels.messageHint}
        </p>
        {errors.message ? (
          <p id="estimate-message-error" className="field-error">
            {messageFor("message")}
          </p>
        ) : null}
      </div>

      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? labels.sending : labels.submit}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  required,
  optionalLabel,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error: string;
  required?: boolean;
  optionalLabel?: string;
  type?: string;
  autoComplete?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}{" "}
        {required ? (
          <span aria-hidden="true">*</span>
        ) : (
          <span className="optional">({optionalLabel})</span>
        )}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-required={required || undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={errorId} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
