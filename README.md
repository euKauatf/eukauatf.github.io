<h1 align="center">
☕<br>
Portfólio - Kauã's Caffè
</h1>
<p align="center">
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white">
<img alt="React" src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB">
<img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white">
</p>

Meu portfólio, com os projetos que fiz para problemas do dia a dia. O tema de cafeteria continua aqui: a xícara, o balcão e o grão no logo.

**No ar:** [eukauatf.github.io](https://eukauatf.github.io), em português, e [eukauatf.github.io/en](https://eukauatf.github.io/en), em inglês.

<img alt="Prévia do portfólio: nome, tela de um projeto e uma xícara de café no balcão" src="app/public/previa/inicio.jpg">

## Páginas

- **Início:** projetos, sobre mim e contato.
- **Projetos:** uma página para cada um, com o problema, a minha parte e uma demonstração que funciona no navegador.
- **Contato:** e-mail, telefone, redes e formulário.
- **Como fiz este site:** a simulação do café, a velocidade e a acessibilidade, com demonstrações.
- **Página não encontrada:** alguém derrubou o café.

## Rodar no computador

É preciso ter o Node.js 22.12 ou mais novo.

```bash
cd app
npm install
npm run dev
```

Antes de publicar, `npm run lint` e `npm run build` conferem o código.

## Publicar

Cada envio para a `main` publica o site no GitHub Pages. O passo a passo está em `.github/workflows/publicar.yml`.

## Onde fica cada coisa

```text
app/
├── curriculo/     currículos em HTML, em português e em inglês, que viram os PDFs
├── plugins/       gera o HTML de cada página, com título e prévia do link
├── public/        PDFs do currículo, fonte, ícones e imagens de prévia
└── src/
    ├── assets/      imagens dos projetos
    ├── components/  partes das páginas
    ├── data/        textos dos projetos, contatos e dados de cada página
    ├── hooks/
    ├── pages/
    ├── routes/
    ├── styles/      cores dos modos claro e escuro, e animações
    └── utils/
```

Para criar uma página nova, adicione a tela em `src/routes/router.tsx` e os endereços, o título, a descrição e a imagem em `src/data/paginas.ts`.

Os textos ficam nas duas línguas, lado a lado: `t("Ver projetos", "See projects")`. A língua vem do endereço, e quem escolhe é o `src/hooks/useIdioma.ts`.

## Contato

- E-mail: [kauafvr1612@gmail.com](mailto:kauafvr1612@gmail.com)
- LinkedIn: [linkedin.com/in/eukauatf](https://www.linkedin.com/in/eukauatf)

A fonte Schibsted Grotesk usa a [licença OFL](app/public/fontes/OFL.txt).
