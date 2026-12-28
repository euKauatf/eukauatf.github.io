import type { MouseEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { useIdioma } from "../hooks/useIdioma";

interface Props {
  secao: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

/** Link para uma seção da página inicial. Se já estiver nela, rola com suavidade. */
export function LinkSecao({ secao, className, onClick, children }: Props) {
  const { rota, para } = useIdioma();
  const destino = `${para("/")}#${secao}`;

  function rolar(evento: MouseEvent) {
    onClick?.();
    const novaAba = evento.ctrlKey || evento.metaKey || evento.shiftKey;
    const alvo = document.getElementById(secao);
    if (rota !== "/" || novaAba || !alvo) return;

    // Sem isto, o React Router pede outra rolagem por causa do #, e a página para fora do lugar
    evento.preventDefault();
    history.replaceState(history.state, "", destino);
    const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    alvo.scrollIntoView({ behavior: semMovimento ? "instant" : "smooth" });
    alvo.focus({ preventScroll: true });
  }

  return (
    <Link to={destino} onClick={rolar} className={className}>
      {children}
    </Link>
  );
}
