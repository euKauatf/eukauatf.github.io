import type { ReactElement } from "react";
import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../components/Layout";
import { paginas, type Rota } from "../data/paginas";
import Home from "../pages/Main";
import ComoFiz from "../pages/ComoFiz";
import Contato from "../pages/Contato";
import NotFound from "../pages/NotFound";
import ProjetoConexa from "../pages/ProjetoConexa";
import ProjetoEstugram from "../pages/ProjetoEstugram";
import ProjetoEstudosCSharp from "../pages/ProjetoEstudosCSharp";
import ProjetoKauaffe from "../pages/ProjetoKauaffe";
import ProjetoOtaviano from "../pages/ProjetoOtaviano";
import ProjetoSigme from "../pages/ProjetoSigme";

const telas: Record<Rota, ReactElement> = {
  "/": <Home />,
  "/projetos/otaviano-transportes": <ProjetoOtaviano />,
  "/projetos/sigme": <ProjetoSigme />,
  "/projetos/conexa": <ProjetoConexa />,
  "/projetos/estudos-csharp": <ProjetoEstudosCSharp />,
  "/projetos/estugram": <ProjetoEstugram />,
  "/projetos/kauaffe": <ProjetoKauaffe />,
  "/contato": <Contato />,
  "/como-fiz": <ComoFiz />,
};

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      // A mesma tela atende os dois endereços, em português e em inglês
      ...(Object.keys(telas) as Rota[]).flatMap((rota) => [
        { path: rota, element: telas[rota] },
        { path: paginas[rota].en, element: telas[rota] },
      ]),
      { path: "*", element: <NotFound /> },
    ],
  },
]);
