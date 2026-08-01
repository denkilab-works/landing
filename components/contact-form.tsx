"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { HiPaperAirplane } from "react-icons/hi2";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL } from "@/core/company";
import {
  buildMailtoUrl,
  validateContactDraft,
  type ContactDraft,
  type ContactErrors,
} from "@/core/contact-form";

const EMPTY: ContactDraft = { name: "", email: "", subject: "", message: "" };

/**
 * Interface Adapters — "Humble Object" sopra le regole in core/contact-form.ts.
 *
 * Ogni decisione (cosa e' valido, cosa e' spedibile, com'e' fatto il mailto)
 * sta nelle funzioni pure testate; qui restano stato di input e markup.
 *
 * Il form precedente non inviava nulla: gli input erano non controllati e
 * privi di attributo `name`, quindi nessun dato veniva raccolto, e dopo un
 * `setTimeout` di 1500 ms mostrava "Messaggio inviato!". Ora il messaggio
 * parte davvero, tramite il client di posta dell'utente.
 */
export function ContactForm() {
  const t = useTranslations("contact.form");
  const [draft, setDraft] = useState<ContactDraft>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState(false);

  const update = (field: keyof ContactDraft) => (value: string) => {
    const next = { ...draft, [field]: value };
    setDraft(next);
    if (touched) setErrors(validateContactDraft(next));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);

    const found = validateContactDraft(draft);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    window.location.href = buildMailtoUrl(CONTACT_EMAIL, draft);
  };

  const errorFor = (field: keyof ContactDraft) =>
    errors[field] ? t(`errors.${errors[field]}`) : undefined;

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="space-y-2">
        <h3 className="text-2xl font-bold font-heading">{t("title")}</h3>
        <p className="text-muted-foreground">{t("description")}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field
          id="name"
          label={t("name")}
          placeholder={t("placeholders.name")}
          value={draft.name}
          onChange={update("name")}
          error={errorFor("name")}
        />
        <Field
          id="email"
          type="email"
          label={t("email")}
          placeholder={t("placeholders.email")}
          value={draft.email}
          onChange={update("email")}
          error={errorFor("email")}
        />
      </div>

      <Field
        id="subject"
        label={t("subject")}
        placeholder={t("placeholders.subject")}
        value={draft.subject}
        onChange={update("subject")}
        error={errorFor("subject")}
      />

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium">
          {t("message")}
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder={t("placeholders.message")}
          className="min-h-[120px]"
          value={draft.message}
          onChange={(e) => update("message")(e.target.value)}
          aria-invalid={errorFor("message") ? true : undefined}
          aria-describedby={errorFor("message") ? "message-error" : undefined}
        />
        {errorFor("message") && (
          <p id="message-error" role="alert" className="text-sm text-destructive">
            {errorFor("message")}
          </p>
        )}
      </div>

      <Button type="submit" className="w-full">
        {t("submit")}
        <HiPaperAirplane className="ml-2 h-4 w-4" aria-hidden="true" />
      </Button>
    </form>
  );
}

type FieldProps = {
  readonly id: keyof ContactDraft;
  readonly label: string;
  readonly placeholder: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly error?: string;
  readonly type?: string;
};

function Field({
  id,
  label,
  placeholder,
  value,
  onChange,
  error,
  type = "text",
}: FieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
