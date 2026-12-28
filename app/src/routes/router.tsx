import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../components/Layout";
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

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/projetos/otaviano-transportes", element: <ProjetoOtaviano /> },
      { path: "/projetos/sigme", element: <ProjetoSigme /> },
      { path: "/projetos/conexa", element: <ProjetoConexa /> },
      { path: "/projetos/estudos-csharp", element: <ProjetoEstudosCSharp /> },
      { path: "/projetos/estugram", element: <ProjetoEstugram /> },
      { path: "/projetos/kauaffe", element: <ProjetoKauaffe /> },
      { path: "/contato", element: <Contato /> },
      { path: "/como-fiz", element: <ComoFiz /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
