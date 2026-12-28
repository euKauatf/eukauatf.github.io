import type { MouseEvent, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

interface Props {
  secao: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

/** Link para uma seção da página inicial. Se já estiver nela, rola com suavidade. */
export function LinkSecao({ secao, className, onClick, children }: Props) {
  const naInicial = useLocation().pathname === "/";

  function rolar(evento: MouseEvent) {
    onClick?.();
    const novaAba = evento.ctrlKey || evento.metaKey || evento.shiftKey;
    const alvo = document.getElementById(secao);
    if (!naInicial || novaAba || !alvo) return;

    // Sem isto, o React Router pede outra rolagem por causa do #, e a página para fora do lugar
    evento.preventDefault();
    history.replaceState(history.state, "", `/#${secao}`);
    const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    alvo.scrollIntoView({ behavior: semMovimento ? "instant" : "smooth" });
    alvo.focus({ preventScroll: true });
  }

  return (
    <Link to={`/#${secao}`} onClick={rolar} className={className}>
      {children}
    </Link>
  );
}
