"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { validatePreCadastro } from "@/utils/validate-pre-cadastro";
import type { FormErrors } from "../types/pre-cadastro";

export function usePreCadastroForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [company, setCompany] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const errorList = Object.entries(errors).filter(([, msg]) => msg) as [
    string,
    string,
  ][];
  const hasErrors = errorList.length > 0;

  useEffect(() => {
    return () => {
      setErrors({});
      setCompany(null);
      setSending(false);
      setSubmitError(null);
    };
  }, []);

  useEffect(() => {
    if (hasErrors) summaryRef.current?.focus();
  }, [errors, hasErrors]);

  async function handleSubmit(
    e: FormEvent<HTMLFormElement>,
    additionalOpen: boolean,
  ) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (additionalOpen) data.set("adicional_ativo", "sim");
    else data.delete("adicional_ativo");
    const found = validatePreCadastro(data);
    setErrors(found);
    setSubmitError(null);
    if (Object.keys(found).length > 0) return;

    setSending(true);
    try {
      const response = await fetch("/api/pre-cadastro", {
        method: "POST",
        body: data,
      });
      if (response.status === 400 || response.status === 409) {
        const body = (await response.json()) as { errors?: FormErrors };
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
    errorList,
    company,
    sending,
    submitError,
    summaryRef,
    handleSubmit,
  };
}
