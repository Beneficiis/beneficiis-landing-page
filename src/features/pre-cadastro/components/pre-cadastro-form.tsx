"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Button, ButtonLink } from "@/components/button";
import { Panel } from "@/components/card";
import { Dialog } from "@/components/dialog";
import { Checkbox, Field } from "@/components/field";
import { formatCnpj, formatPhone } from "@/utils/masks";
import { usePreCadastroForm } from "../hooks/use-pre-cadastro-form";
import { PrivacyPolicy } from "./privacy-policy";

const lgpdNotice =
  "Os dados fornecidos serão utilizados para o pré-cadastro, a comunicação sobre o lançamento da plataforma e a disponibilização do acesso gratuito. Mediante autorização, os dados do responsável principal também poderão ser utilizados para o envio de newsletters, informações institucionais e conteúdos explicativos e comerciais sobre os serviços da BENEFICIIS. O tratamento observará a Lei nº 13.709/2018, a Lei Geral de Proteção de Dados Pessoais (LGPD).";

/** Aplica a máscara ao digitar, direto no campo (os campos não são controlados). */
const mask = (format: (value: string) => string) => ({
  onChange: (e: ChangeEvent<HTMLInputElement>) => {
    e.currentTarget.value = format(e.currentTarget.value);
  },
});

const groupTitle =
  "float-left mb-espaco-4 w-full p-0 rotulo tracking-[0.06em] text-texto-suave uppercase";
const group = "m-0 min-w-0 border-0 border-t border-borda p-0 pt-espaco-6";
const grid = "clear-both grid gap-x-espaco-6 gap-y-espaco-5 sm:grid-cols-2";

function InfoIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 11v6" />
      <path d="M12 7.5h.01" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="flex-none transition-transform duration-200 group-open:rotate-180"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Botão (i) do responsável principal; o aviso da LGPD abre ao clicar. */
function LgpdInfo() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  return (
    <span ref={ref} className="relative inline-flex normal-case">
      <button
        type="button"
        aria-label="Como os dados pessoais serão usados"
        aria-expanded={open}
        aria-controls="pc-tip-lgpd"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            e.preventDefault();
            setOpen(false);
          }
        }}
        className="-my-2 grid size-8 place-items-center rounded-lg bg-superficie-3 tracking-normal text-destaque shadow-[inset_0_0_0_1px_var(--borda-controle)] transition-colors hover:text-texto hover:shadow-[inset_0_0_0_1px_var(--texto-sutil)] aria-expanded:text-texto aria-expanded:shadow-[inset_0_0_0_1px_var(--texto-sutil)]"
      >
        <InfoIcon />
      </button>
      <span
        id="pc-tip-lgpd"
        role="note"
        className={`absolute right-[-4px] bottom-[calc(100%+12px)] z-30 w-[min(380px,80vw)] rounded-md bg-superficie-3 px-espaco-4 py-espaco-3 text-left text-xs leading-[18px] font-normal tracking-normal text-texto shadow-flutuante transition-[opacity,transform] duration-150 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible translate-y-1 opacity-0"
        }`}
      >
        {lgpdNotice}
      </span>
    </span>
  );
}

/** Formulário de pré-cadastro. Por enquanto valida e confirma só no cliente. */
export function PreCadastroForm() {
  const {
    errors,
    errorList,
    company,
    sending,
    submitError,
    summaryRef,
    handleSubmit,
  } = usePreCadastroForm();
  const [policyOpen, setPolicyOpen] = useState(false);
  const [additionalOpen, setAdditionalOpen] = useState(false);
  const additionalRef = useRef<HTMLDetailsElement>(null);

  if (company !== null) {
    return (
      <Panel as="div" role="status" className="min-w-0 items-start">
        <h2 className="m-0 h2">Pré-cadastro enviado</h2>
        <p className="m-0 corpo-lg text-texto-suave">
          Recebemos os dados da {company || "sua empresa"}. Vamos avisar sobre o
          lançamento da plataforma pelo e-mail informado.
        </p>
        <ButtonLink href="/" variant="secundaria">
          Retorne à página inicial
        </ButtonLink>
      </Panel>
    );
  }

  return (
    <Panel as="div" className="min-w-0">
      <form
        noValidate
        aria-labelledby="h-form"
        onSubmit={(e) => handleSubmit(e, additionalRef.current?.open ?? false)}
        className="flex flex-col gap-espaco-6"
      >
        <h2 id="h-form" className="m-0 h2">
          Formulário de pré-cadastro
        </h2>

        {errorList.length > 0 && (
          <div
            ref={summaryRef}
            tabIndex={-1}
            aria-labelledby="h-erros"
            className="rounded-md border border-erro bg-erro-fundo px-espaco-6 py-espaco-4 text-texto outline-none"
          >
            <h3 id="h-erros" className="m-0 mb-espaco-2 titulo">
              Confira os campos destacados
            </h3>
            <ul className="m-0 flex list-disc flex-col gap-espaco-1 pl-5">
              {errorList.map(([field, msg]) => (
                <li key={field}>
                  <a
                    href={
                      field === "politica" ? "#pc-politica" : `#pc-${field}`
                    }
                    className="text-erro"
                  >
                    {msg}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <fieldset className={group}>
          <legend className={groupTitle}>Dados da empresa</legend>
          <div
            className={`${grid} sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]`}
          >
            <Field
              id="pc-empresa"
              name="empresa"
              label="Nome da empresa"
              autoComplete="organization"
              placeholder="Ex.: Empresa Exemplo Ltda"
              required
              error={errors.empresa}
            />
            <Field
              id="pc-cnpj"
              name="cnpj"
              label="CNPJ"
              autoComplete="off"
              inputMode="numeric"
              maxLength={18}
              {...mask(formatCnpj)}
              placeholder="00.000.000/0000-00"
              required
              error={errors.cnpj}
            />
          </div>
        </fieldset>

        <fieldset className={group}>
          <legend
            className={`${groupTitle} flex items-center justify-between gap-espaco-3`}
          >
            <span>Responsável principal</span>
            <LgpdInfo />
          </legend>
          <div className={grid}>
            <Field
              id="pc-responsavel"
              name="responsavel"
              label="Responsável"
              autoComplete="name"
              placeholder="Nome completo"
              required
              error={errors.responsavel}
            />
            <Field
              id="pc-cargo"
              name="cargo"
              label="Cargo na empresa"
              autoComplete="organization-title"
              placeholder="Ex.: Gerente de logística"
              required
              error={errors.cargo}
            />
            <Field
              id="pc-email"
              name="email"
              label="E-mail"
              type="email"
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              placeholder="nome@empresa.com.br"
              required
              error={errors.email}
            />
            <Field
              id="pc-telefone"
              name="telefone"
              label="Telefone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              maxLength={15}
              {...mask(formatPhone)}
              placeholder="(DDD) 00000-0000"
              required
              error={errors.telefone}
            />
          </div>
        </fieldset>

        <details
          ref={additionalRef}
          className="group border-t border-borda pt-espaco-4"
          onToggle={(e) => setAdditionalOpen(e.currentTarget.open)}
        >
          <summary className="inline-flex min-h-11 list-none items-center gap-espaco-2 font-sans font-semibold text-texto marker:content-none [&::-webkit-details-marker]:hidden">
            Adicionar responsável adicional (opcional)
            <ChevronIcon />
          </summary>
          <div className={`${grid} mt-espaco-4`}>
            <Field
              id="pc-nome_adicional"
              name="nome_adicional"
              label="Responsável adicional"
              autoComplete="off"
              placeholder="Nome completo"
              error={errors.nome_adicional}
              required={additionalOpen}
            />
            <Field
              id="pc-cargo_adicional"
              name="cargo_adicional"
              label="Cargo na empresa"
              autoComplete="off"
              placeholder="Ex.: Analista financeiro"
              error={errors.cargo_adicional}
              required={additionalOpen}
            />
            <Field
              id="pc-email_adicional"
              name="email_adicional"
              label="E-mail"
              type="email"
              autoComplete="off"
              inputMode="email"
              spellCheck={false}
              placeholder="nome@empresa.com.br"
              error={errors.email_adicional}
              required={additionalOpen}
            />
            <Field
              id="pc-telefone_adicional"
              name="telefone_adicional"
              label="Telefone"
              type="tel"
              autoComplete="off"
              inputMode="tel"
              maxLength={15}
              {...mask(formatPhone)}
              placeholder="(DDD) 00000-0000"
              error={errors.telefone_adicional}
              required={additionalOpen}
            />
          </div>
        </details>

        <div className="flex flex-col gap-espaco-4">
          <fieldset className="m-0 flex min-w-0 flex-col gap-espaco-3 rounded-md border-0 bg-superficie-2 p-espaco-6">
            <legend className="float-left mb-espaco-3 w-full p-0 font-sans text-base leading-6 font-semibold text-texto">
              Autorizações para recebimento de conteúdos
            </legend>
            <div className="clear-both flex flex-col gap-espaco-3">
              <Checkbox name="autoriza_email" value="sim">
                Autorizo o recebimento de conteúdos informativos e comerciais da
                BENEFICIIS por e-mail.
              </Checkbox>
              <Checkbox name="autoriza_whatsapp" value="sim">
                Autorizo o recebimento de conteúdos informativos e comerciais da
                BENEFICIIS pelo WhatsApp.
              </Checkbox>
            </div>
          </fieldset>
          <p className="m-0 px-espaco-2 legenda text-[12px] leading-[18px] text-texto-suave">
            As autorizações são facultativas, não condicionam o pré-cadastro,
            aplicam-se apenas ao responsável principal e podem ser revogadas a
            qualquer momento. As caixas são apresentadas desmarcadas, sendo
            necessária a marcação pelo usuário para que a autorização seja
            válida.
          </p>
        </div>

        <div className="flex flex-col gap-espaco-6 border-t border-borda pt-espaco-8">
          <div
            id="pc-politica"
            tabIndex={-1}
            className="flex flex-col gap-espaco-2 outline-none"
          >
            <Checkbox
              name="aceite_politica"
              value="sim"
              required
              aria-describedby={errors.politica ? "pc-politica-msg" : undefined}
              aria-invalid={errors.politica ? true : undefined}
            >
              Li e aceito a{" "}
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setPolicyOpen(true)}
                className="font-semibold text-titulo-destaque underline underline-offset-3 hover:decoration-2"
              >
                Política de Privacidade
              </button>
              .{" "}
              <span aria-hidden="true" className="font-semibold text-erro">
                *
              </span>
            </Checkbox>
            {errors.politica && (
              <span
                id="pc-politica-msg"
                role="alert"
                className="pl-8 legenda text-erro"
              >
                {errors.politica}
              </span>
            )}
          </div>
          {submitError && (
            <p role="alert" className="m-0 corpo-sm text-erro">
              {submitError}
            </p>
          )}
          <Button type="submit" size="lg" className="w-full" disabled={sending}>
            {sending ? "Enviando..." : "Fazer pré-cadastro"}
          </Button>
        </div>
      </form>

      <Dialog
        open={policyOpen}
        onClose={() => setPolicyOpen(false)}
        title="Política de Privacidade"
        closeLabel="Entendi"
      >
        <PrivacyPolicy />
      </Dialog>
    </Panel>
  );
}
