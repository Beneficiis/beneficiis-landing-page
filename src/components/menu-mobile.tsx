import Link from "next/link";
import { ButtonLink } from "./button";
import { navLinks, preCadastro } from "./site-navigation";

type MenuMobileProps = {
  open: boolean;
  pathname: string;
  onNavigate: () => void;
};

export function MenuMobile({ open, pathname, onNavigate }: MenuMobileProps) {
  return (
    <>
      <div
        aria-hidden="true"
        data-open={open}
        onClick={onNavigate}
        className="menu-fundo"
      />
      <div
        id="menu-tela"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-open={open}
        inert={!open}
        className="menu-tela"
      >
        <nav
          aria-label="Menu móvel"
          className="menu-tela-links flex flex-col gap-espaco-1 px-espaco-4 py-espaco-8 sm:px-espaco-6"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={pathname === href ? "page" : undefined}
              className="flex min-h-12 w-full items-center rounded-md px-espaco-4 titulo text-texto no-underline aria-[current=page]:bg-superficie-2 aria-[current=page]:text-titulo-destaque"
            >
              {label}
            </Link>
          ))}
          <ButtonLink
            href={preCadastro.href}
            size="lg"
            onClick={onNavigate}
            className="mt-espaco-6 min-h-12 w-full max-sm:h-auto max-sm:min-h-13"
          >
            {preCadastro.label}
          </ButtonLink>
        </nav>
      </div>
    </>
  );
}
