"use client";

import { useState } from "react";
import { Button } from "@/components/button";
import { Dialog } from "@/components/dialog";
import { Checkbox, Field } from "@/components/field";

/** Demonstração de Field, Checkbox e Dialog com validação simples. */
export function FormPlayground() {
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);

  const emailError =
    submitted && !email.includes("@") ? "Informe um e-mail válido." : undefined;
  const acceptError = submitted && !accepted ? "Aceite a política." : undefined;

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="grid max-w-xl gap-espaco-6"
    >
      <Field
        id="demo-empresa"
        label="Nome da empresa"
        placeholder="Ex.: Empresa Exemplo Ltda"
      />
      <Field
        id="demo-email"
        label="E-mail"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="nome@empresa.com.br"
        help="Usaremos este e-mail para o acesso gratuito."
        error={emailError}
      />
      <Field
        id="demo-valor"
        label="Valor"
        prefix="R$"
        inputMode="numeric"
        placeholder="0,00"
      />

      <div className="grid gap-espaco-2">
        <Checkbox
          className="sm:text-base sm:leading-6"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
        >
          Li e aceito a{" "}
          <button
            type="button"
            onClick={() => setPolicyOpen(true)}
            aria-haspopup="dialog"
            className="font-semibold text-titulo-destaque underline underline-offset-3 hover:decoration-2"
          >
            Política de Privacidade
          </button>
          .
        </Checkbox>
        {acceptError && (
          <span role="alert" className="pl-8 legenda text-erro">
            {acceptError}
          </span>
        )}
      </div>

      <div>
        <Button type="submit" size="lg">
          Fazer pré-cadastro
        </Button>
      </div>

      <Dialog
        open={policyOpen}
        onClose={() => setPolicyOpen(false)}
        title="Política de Privacidade"
      >
        <p className="corpo text-texto-suave">
          Texto de exemplo do diálogo. Use Esc, o botão X ou clique fora para
          fechar.
        </p>
      </Dialog>
    </form>
  );
}
