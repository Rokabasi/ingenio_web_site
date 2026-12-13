"use client";

import { FormEvent, useState } from "react";

const fields = [
  { name: "nom", label: "Nom complet", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "telephone", label: "Téléphone", type: "tel", required: false },
  {
    name: "formation",
    label: "Formation souhaitée",
    type: "text",
    required: true,
  },
] as const;

export function InscriptionForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="card border-l-4 border-l-green p-6 sm:p-8">
        <p className="font-display text-2xl font-semibold text-ink">
          Demande enregistrée
        </p>
        <p className="mt-3 text-stone">
          Merci. Notre équipe Academia vous recontactera pour finaliser votre
          inscription.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-5 shadow-(--shadow-md) sm:p-7 lg:p-9">
      {fields.map((field) => (
        <label key={field.name} className="block">
          <span className="form-label">
            {field.label}
            {field.required ? " *" : ""}
          </span>
          <input
            name={field.name}
            type={field.type}
            required={field.required}
            className="form-control"
          />
        </label>
      ))}
      <label className="block">
        <span className="form-label">Message</span>
        <textarea
          name="message"
          rows={4}
          className="form-control"
        />
      </label>
      <button
        type="submit"
        className="btn btn-primary"
      >
        Envoyer ma demande
      </button>
    </form>
  );
}
