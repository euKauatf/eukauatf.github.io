import { Abertura } from "../components/Abertura";
import { Trilha } from "../components/cafe/Trilha";
import { Convite } from "../components/Convite";
import { ListaProjetos } from "../components/projetos/ListaProjetos";
import { Sobre } from "../components/Sobre";
import { usePagina } from "../hooks/usePagina";

export default function MainPage() {
  usePagina("/");

  return (
    <>
      <Abertura />
      <Trilha>
        <ListaProjetos />
        <Sobre />
        <Convite />
      </Trilha>
    </>
  );
}
