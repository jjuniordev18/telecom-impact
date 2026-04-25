# Telecom Impact v5

Aplicativo de análise de impacto em telecomunicações para operações de mineração. Permite simular desligamentos de linhas, transformadores e chaves SF, identificando ativos afetados em tempo real.

## Funcionalidades

- **Visão Geral** — Dashboard com cards de status (sem interrupção, com interrupção, interrupção imediata, dados incompletos)
- **Filtros** — Por localização, mina, tipo, trafo e linha
- **Simulação** — Selecione trafos, chaves SF e linhas para simular desligamento e ver impacto
- **Diagrama** — Visualização gráfica dos ativos agrupados por linha, com destaque para afetados
- **Pesquisa Avançada** — Busca combinada por linha, trafo e chave
- **Modo Admin** — Criar, editar e excluir ativos (senha protegido)
- **Temas** — 6 paletas de cor (Oceano, Uva, Floresta, Pôr do Sol, Rosa, Ciano)
- **Relógio + Clima** — Relógio em tempo real e previsão do tempo (Open-Meteo)
- **Exportar/Importar** — Dados em JSON
- **Modo Escuro/Claro**

## Tecnologias

- HTML5 + CSS3 + JavaScript (vanilla)
- TailwindCSS (CDN)
- SVG para diagramas
- Open-Meteo API (clima, sem API key)
- Netlify (hospedagem)

## Estrutura do Projeto

```
Telecom_Impact/
├── index.html                    # Página principal
├── script.js                     # Lógica da aplicação
├── styles.css                    # Estilos customizados
├── netlify.toml                  # Configuração do Netlify
├── firebase-rules.txt            # Regras Firebase (referência)
├── README.md                     # Documentação
└── imagens telecom impact/       # Imagens dos tipos de ativo
    ├── torre.png
    ├── poste.png
    ├── shelter.png
    ├── skid.png
    └── data center.png
```

## Deploy no Netlify

### Opção 1: Drag & Drop
1. Acesse [app.netlify.com](https://app.netlify.com)
2. Arraste a pasta `Telecom_Impact/` para "Drop folder here"
3. Pronto

### Opção 2: GitHub + Netlify (Recomendado)
```bash
git init
git add .
git commit -m "Deploy v5"
git branch -M main
git remote add origin https://github.com/SEU_USER/telecom-impact.git
git push -u origin main
```
Depois no Netlify: **Add new site > Import an existing project > GitHub** e selecione o repo.

## Admin

Clique "Entrar como admin" e use a senha: `admin#2026!`

## Changelog v5

- Botão de tema com ícones sol/lua
- Paleta de 6 temas de cor
- Relógio em tempo real + widget de clima
- Modal de configurações simplificado
- Abas com ícones e gradientes
- Diagrama com badges coloridas para linhas
- Legenda do diagrama movida para o topo
- Logo com animação de gradiente
- Estados operacionais com borda neon
- Correção de filtros invisíveis no modo escuro
- Correção de layout da aba de simulação
- Suporte a ativos do tipo SKID
- Imagens ajustadas nos cards
