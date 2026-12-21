"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { validatePreCadastro } from "@/utils/validate-pre-cadastro";
import type { FormErrors } from "../types/pre-cadastro";

export function usePreCadastroForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [company, setCompany] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const focusErrors = useRef(false);

  const hasErrors = Object.values(errors).some(Boolean);

  useEffect(() => {
    return () => {
      setErrors({});
      setCompany(null);
      setSending(false);
      setSubmitError(null);
    };
  }, []);

  useEffect(() => {
    if (hasErrors && focusErrors.current) {
      focusErrors.current = false;
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [errors, hasErrors]);

  function readForm(form: HTMLFormElement, additionalOpen: boolean) {
    const data = new FormData(form);
    if (additionalOpen) data.set("adicional_ativo", "sim");
    else data.delete("adicional_ativo");
    return data;
  }

  function handleChange(
    e: FormEvent<HTMLFormElement>,
    additionalOpen: boolean,
  ) {
    const { name } = e.target as HTMLInputElement;
    const key = (
      name === "aceite_politica" ? "politica" : name
    ) as keyof FormErrors;
    if (!errors[key]) return;

    const found = validatePreCadastro(
      readForm(e.currentTarget, additionalOpen),
    );
    setErrors((current) => {
      const next = { ...current };
      if (found[key]) next[key] = found[key];
      else delete next[key];
      return next;
    });
  }

  async function handleSubmit(
    e: FormEvent<HTMLFormElement>,
    additionalOpen: boolean,
  ) {
    e.preventDefault();
    const data = readForm(e.currentTarget, additionalOpen);
    const found = validatePreCadastro(data);
    focusErrors.current = Object.keys(found).length > 0;
    setErrors(found);
    setSubmitError(null);
    if (focusErrors.current) return;

    setSending(true);
    try {
      const response = await fetch("/api/pre-cadastro", {
        method: "POST",
        body: data,
      });
      if (response.status === 400 || response.status === 409) {
        const body = (await response.json()) as { errors?: FormErrors };
        focusErrors.current = true;
        setErrors(body.errors ?? {});
        return;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setCompany(String(data.get("empresa") ?? "").trim());
    } catch {
      setSubmitError(
        "Não foi possível concluir o pré-cadastro agora. Tente novamente em instantes.",
      );
    } finally {
      setSending(false);
    }
  }

  return {
    errors,
    company,
    sending,
    submitError,
    formRef,
    handleChange,
    handleSubmit,
  };
}
