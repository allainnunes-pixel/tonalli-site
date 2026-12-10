# TONALLI — ativar leads automáticos + GA4 (2 passos do Allain)

O site já está pronto: `assets/tonalli-config.js` tem dois campos vazios.
Preencher os dois e publicar ativa tudo. Enquanto vazios, nada muda no site.

## Passo 1 — Leads na planilha (Apps Script, ~3 min, uma vez só)

1. Abrir a planilha **TONALLI — Leads do Quiz Multiverso**:
   https://docs.google.com/spreadsheets/d/1xrfaC7IBwSGruBMyr4-lw8SvOuQZMsCe9vJBk9diGRQ/edit
2. Menu **Extensões → Apps Script**. Apagar o conteúdo e colar todo o
   arquivo `leads-apps-script.gs` (desta pasta). Salvar (Ctrl+S).
3. **Implantar → Nova implantação → engrenagem → App da Web**:
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
   - **Implantar** → autorizar com a conta allainduarte.tonalli@gmail.com
     (se aparecer "app não verificado": Avançado → Acessar mesmo assim).
4. Copiar a **URL do app da Web** (termina em `/exec`) e mandar para a Muse
   colar em `LEADS_ENDPOINT` — ou colar direto em `assets/tonalli-config.js`.

Resultado: cada envio do quiz (botões WhatsApp/e-mail, com aceite LGPD)
grava uma linha na aba **Leads** e manda e-mail de aviso para
allainduarte.tonalli@gmail.com. O WhatsApp continua abrindo como hoje.

## Passo 2 — Google Analytics (GA4, ~3 min, uma vez só)

1. Abrir https://analytics.google.com com allainduarte.tonalli@gmail.com →
   **Começar a medir / Criar conta**: nome `TONALLI`, propriedade
   `tonalli.com.br`, fuso **(GMT-03:00) São Paulo**, moeda **Real (BRL)**.
2. Em **Fluxos de dados → Web**: URL `https://tonalli.com.br`, nome
   `Site TONALLI` → criar.
3. Copiar o **ID de medição** (`G-XXXXXXXXXX`) e mandar para a Muse colar
   em `GA4_ID` — ou colar direto em `assets/tonalli-config.js`.

Resultado: page_view (home + multiverso), quiz_start, quiz_complete e
lead_submit chegam no GA4 com origem/UTM. Sem contador público no site.

## Redes sociais (criar, depois a Muse linka no site)

Não foi encontrado perfil oficial da TONALLI no Instagram/LinkedIn.
Sugestões de nome (tentar nesta ordem): `@tonalli.sistemas`,
`@tonallisistemas`, `@somos.tonalli`.
Foto de perfil: `tonalli-avatar-whatsapp-1024.png` do kit de identidade.
Bio curta: "Vigia NFS-e no TOTVS RM: rejeitou, avisamos no WhatsApp com a
causa e a correção. tonalli.com.br · (31) 99295-2906".
LinkedIn: criar **Página de empresa** "TONALLI Sistemas e Tecnologia"
(linkedin.com/company/setup/new), mesmo avatar e descrição.
Depois de criar, mandar os links para a Muse colocar no rodapé do site.
