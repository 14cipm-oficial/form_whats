# Mapeamento do Ecossistema Integrado – 14ª CIPM (PMMS)

Documento técnico de referência contendo o inventário de todas as **planilhas**, **scripts (Apps Script)**, **endpoints**, **regras de negócio** e **credenciais de segurança** que compõem o ecossistema do site [relatorio.zerog.com.br](https://relatorio.zerog.com.br), bem como o roteiro para replicação em outras unidades policiais militares.

---

## 1. Visão Geral da Arquitetura

O ecossistema é composto por quatro camadas integradas:

```mermaid
flowchart TD
    subgraph Frontend["1. Frontend & Interfaces (GitHub Pages / GAS)"]
        A["relatorio.zerog.com.br<br>(Resumo Diário da Viatura)"]
        B["relatorio.zerog.com.br/eventos<br>(Escala & Solicitações de Serviço)"]
        C["Web App Apps Script<br>(Assunção & Encerramento de Plantão)"]
    end

    subgraph Auth["2. Autenticação & Autorização"]
        GSI["Google Identity Services (OAuth 2.0)<br>Client ID GCP: a-cipm"]
        GRP["Google Group:<br>14cipm-geral@googlegroups.com"]
        ABA_AUT["Aba: 'Autorizados'<br>(Planilha de Eventos)"]
    end

    subgraph Scripts["3. Google Apps Script (Backends)"]
        S1["Script 1: leitura_assuncao_servico<br>(Plantão & Tabela Guarnição)"]
        S2["Script 2: API de Eventos & Validação<br>(Ocorrências / SS / Autenticação)"]
        S3["Script 3: Receptor de Resumo Diário<br>(Gravação POST)"]
    end

    subgraph Sheets["4. Google Sheets (Bancos de Dados)"]
        P1["Planilha: Controle Pessoal P3<br>(todo_efetivo, Registro_Plantao, Guarnicao_Policial)"]
        P2["Planilha: Equipe de Serviço e Policial Padrão<br>(Cruzamento de Pontuação)"]
        P3["Planilha: Escala & Eventos / Automação PM<br>(Página1, Página2, Autorizados)"]
        P4["Planilha: Registro de Ocorrências Diárias"]
    end

    A --> GSI
    B --> GSI
    GSI --> S2
    S2 --> GRP
    S2 --> ABA_AUT
    C --> S1
    S1 --> P1
    P1 --> P2
    B --> S2
    S2 --> P3
    A --> S3
    S3 --> P4
```

---

## 2. Inventário de Planilhas Google (Google Sheets)

### 📊 Planilha 1: `Controle Pessoal P3`
* **Finalidade:** Base oficial de recursos humanos e cadastro funcional do efetivo da unidade (dados pessoais e administrativos).
* **ID da Planilha:** `189VFhZSpn9VpruRjrNOFXtn8JbZ8wIkdWmkLxaL16Q0`
* **Link de Acesso:** [Abrir Planilha Controle Pessoal P3](https://docs.google.com/spreadsheets/d/189VFhZSpn9VpruRjrNOFXtn8JbZ8wIkdWmkLxaL16Q0/edit?gid=0#gid=0)
* **Abas:**
  1. **`todo_efetivo`** *(Fonte Primária de Dados)*: Matrícula, Graduação, Lotação, Nome de Guerra, Nome Completo, CPF.
  2. **`efetivo_mundonovo`**, **`VENCIDOS`**: Controles internos do P3.

---

### 📊 Planilha 2: `Equipe de Serviço e Policial Padrão`
* **Finalidade:** Repositório operacional de serviço da unidade, controle de viaturas, histórico de plantões e motor de cálculo do programa "Policial Padrão".
* **ID da Planilha:** `18kLtJLfhy7jijao-VTz1t0lpkpYq00YyuPE_7yVefmA`
* **Link de Acesso:** [Abrir Planilha Equipe de Serviço e Policial Padrão](https://docs.google.com/spreadsheets/d/18kLtJLfhy7jijao-VTz1t0lpkpYq00YyuPE_7yVefmA/edit?gid=0#gid=0)
* **Abas e Estrutura:**
  1. **`todo_efetivo`**: Cópia/espelho do efetivo da unidade para alimentar os formulários operacionais.
  2. **`Registro_Plantao`** *(em testes: `Registro_Plantao_Teste`, 21 cols)*: 1 linha por turno/equipe (inclui `Patrulheiro_2`, remoção dos 4 contadores obsoletos, `KM_Final` opcional).
  3. **`Guarnicao_Policial`** *(em testes: `Guarnicao_Policial_Teste`, 9 cols)*: Tabela-ponte vertical com `Pontua_Equipe_VTR`, `Hora_Inicio` e `Hora_Fim` para remanejamentos.
  4. **`Resumo_Diario_Teste`** *(36 cols)*: 29 colunas oficiais do Resumo Diário + 7 metadados (`ID_Resumo`, `ID_Turno`, `Data_Servico`, `Posto_Equipe`, `VTR_Placa`, `Origem_Lancamento`, `STATUS_SISTEMA`).
  5. **`Config_Operacoes`** *(4 cols)*: Cadastro centralizado de Operações Vigentes (`Nome`, `Data_Inicio`, `Data_Fim`, `Ativa`).

---

### 📊 Planilha 3: `Escala & Eventos / Automação PM (Solicitações de Serviço - SS)`
* **Finalidade:** Armazena o banco de dados de eventos, patrulhamento escolar e a lista de exceções de e-mails autorizados.
* **Script Vinculado:** Script 2 (`AKfycbwHoaSSDn417xzEBtawLg_wTjC3saLZ4KFSCKlIdM-M8ZDldH3S_Rnx8PL-VxqEbzvv`)
* **Abas:**
  1. **`Página1`**: Dados das Solicitações de Serviço (SS) e escalas geradas (Data, Hora, Evento/Escola, Arquivo/Link, Atividade).
  2. **`Página2`**: Matriz de horários e pesos para o sorteio do policiamento escolar.
  3. **`Autorizados`**: Lista de e-mails Gmail autorizados a acessar o ecossistema, além dos integrantes do Google Groups.

---

### 📊 Planilha 4: `Registro de Ocorrências Diárias / Resumo Diário`
* **Finalidade:** Recebe o histórico bruto de ocorrências e dados de produtividade submetidos pelas guarnições via formulário principal (`index.html`).
* **ID da Planilha:** `1T0z9UyqshC7IfayLyATPeHVCjjnlugUQQI721V2SvaA`
* **Link de Acesso:** [Abrir Planilha Resumo Diário](https://docs.google.com/spreadsheets/d/1T0z9UyqshC7IfayLyATPeHVCjjnlugUQQI721V2SvaA/edit?gid=0#gid=0)
* **Script Receptor:** Script 3 (`AKfycbzH1s1BBWHp_PtuUwNKNS2Ys3dwS5-h2o6hrFqWPYeoZjGL-tx_w-4bLgEUV2lx04pr`)
* **Nomenclatura Padrão de OPM/Fração:** `Sede`, `2° PEL Iguatemi`, `3° PEL Japorã`, `4° PEL Eldorado`, `Morumbi`.

---

## 3. Inventário de Scripts (Google Apps Script)

| Script | Finalidade | ID / URL de Execução | Sincronização Local |
|---|---|---|---|
| **`leitura_assuncao_servico`** | Backend JSON + Web App do formulário de Assunção e Encerramento (`zerog.com.br/assuncao`). Grava em `Registro_Plantao` e `Guarnicao_Policial`. | ID: `1w4Dh_aVw_RTF1yQPe61cvpK4YS1DA6m7KDF-im7WSgr4X0zIP1rOABCZ`<br>URL: `https://script.google.com/macros/s/AKfycbxrsLCvIjjtNhvok4eSDc01lUkwmsWHzv-lM9mElwbo3xbUWQNu08yPbUJGSnO07jE/exec` | Gerenciado via CLI **`clasp`** na pasta `scripts/leitura_assuncao_servico/` |
| **`Backend Eventos & Auth`** | Fornece API JSON de eventos/SS e valida autorização de e-mails via Google Groups ou aba `Autorizados`. | URL: `https://script.google.com/macros/s/AKfycbwHoaSSDn417xzEBtawLg_wTjC3saLZ4KFSCKlIdM-M8ZDldH3S_Rnx8PL-VxqEbzvv/exec` | Código de referência arquivado em `contexto/codigo.gs` |
| **`Receptor Resumo Diário`** | Recebe submissões POST do formulário principal de ocorrências (`index.html`) e grava linha na planilha. | URL: `https://script.google.com/macros/s/AKfycbzH1s1BBWHp_PtuUwNKNS2Ys3dwS5-h2o6hrFqWPYeoZjGL-tx_w-4bLgEUV2lx04pr/exec` | Configurado diretamente no `index.html` |
| **`ApiSync.gs` (Policial Padrão)** | Ponte somente-leitura da escala/efetivo e leitura/carimbo verde (`PROCESSADO`) das abas operacionais na Planilha `Equipe de Serviço e Policial Padrão`. | ID: `17nhZrlgqQJJd38NhCme3KyOsbKgqGTipXWehKX6g__klsu_91pt0GKKc`<br>URL: `https://script.google.com/macros/s/AKfycbwhI8qqsJoFCG4DgDeYO4vvbp2Mjr3EvT76DD4_bY00N8scametDHi7P06PIgVioCTpAg/exec` | Gerenciado via **`clasp`** no workspace `policial-padrao` (`ApiSync.gs` / `apps-script/`) |

---

## 4. Controle de Acesso e Autenticação (Google Identity)

O ecossistema implementa **Single Sign-On (SSO)** entre todas as páginas sob o domínio `relatorio.zerog.com.br`:

* **Google Cloud Project (GCP):** `a-cipm`
* **Client ID OAuth 2.0:**  
  `81878847414-f2lt8p7fbkjkh46julqdgfuhfcvau22o.apps.googleusercontent.com`
* **Origens JavaScript Autorizadas:**  
  - `https://relatorio.zerog.com.br`  
  - `https://projectselus.github.io`
* **Grupo Oficial de Membros:**  
  👉 **`14cipm-geral@googlegroups.com`** *(Qualquer e-mail membro tem acesso liberado)*.
* **Aba de Exceções Extras:**  
  👉 Aba **`Autorizados`** na planilha de Eventos.
* **Persistência no Celular/Navegador (`localStorage` compartilhado):**
  - `pmms_id_token`: Token JWT autenticado pelo Google.
  - `pmms_user_email`: E-mail verificado do militar.
  - `pmms_user_name`: Nome de exibição.
  - `pmms_dispositivo_autorizado`: Flag `'true'` que evita bloqueio da tela em recarregamentos.

---

## 5. Padrões Operacionais das Frações (14ª CIPM)

Configurados internamente nos formulários para agilizar o preenchimento automático das viaturas e telefones de serviço (padronizados com o Resumo Diário):

| Fração / OPM Padronizada | Municípios / Localidades | Viatura Padrão (Placa) | Prefixo | Telefone Funcional |
|---|---|---|---|---|
| **Sede** | Mundo Novo | `REW-3B07` | `10.3184` | (67) 99268-5540 |
| **2° PEL Iguatemi** | Iguatemi | `SMK-3C53` | `10.3757` | (67) 99211-5349 |
| **3° PEL Japorã** | Japorã | `SMK-7A60` | `10.3747` | (67) 99282-0703 |
| **4° PEL Eldorado** | Eldorado, Porto Morumbi | `UGY-3H55` | `10.3975` | (67) 99217-3603 |
| **Morumbi** | Porto Morumbi, Eldorado | `UGY-3H55` | `10.3975` | (67) 99217-3603 |

---

## 6. Guia de Transposição para Outras Unidades Policiais (Passo a Passo)

Para replicar este ecossistema em outra OPM (Batalhão, Companhia Independente, Pelotão):

### Passo 1: Google Cloud (OAuth 2.0)
1. Crie um projeto no [Google Cloud Console](https://console.cloud.google.com/).
2. Em **APIs e Serviços > Tela de permissão OAuth**, configure o nome da OPM.
3. Em **Credenciais > Criar Credenciais > ID do cliente OAuth**:
   - Tipo de aplicativo: **Aplicativo da Web**.
   - Adicione o domínio da sua unidade em **Origens JavaScript autorizadas** (ex: `https://relatorio.suaopm.com.br` ou `https://sua-organizacao.github.io`).
4. Guarde o `Client ID` gerado.

### Passo 2: Google Groups da Unidade
1. Crie um grupo no [Google Groups](https://groups.google.com/) com todos os policiais da unidade (ex: `suaopm-geral@googlegroups.com`).
2. Garanta que a conta administradora da OPM seja proprietária do grupo.

### Passo 3: Duplicar as Planilhas Modelo
1. Crie uma cópia da planilha `Controle Pessoal P3`:
   - Popule a aba `todo_efetivo` com os policiais da sua OPM (Graduação, Fração/Cidade, Nome de Guerra).
2. Crie uma cópia da planilha de `Escala & Eventos`:
   - Mantenha as abas `Página1`, `Página2` e `Autorizados`.
3. Guarde os IDs das novas planilhas.

### Passo 4: Configurar os Scripts no Google Apps Script
1. No script `leitura_assuncao_servico`:
   - Atualize a constante `ID_PLANILHA_CONTROLE` com o ID da nova planilha de controle da sua OPM.
   - Atualize a constante `PADROES_FRACAO` no `Index.html` com as viaturas, prefixos e telefones das cidades da sua unidade.
   - Implante como **App da Web** (`Executar como: Eu`, `Quem pode acessar: Qualquer pessoa`).
2. No script de `Eventos`:
   - Atualize `CLIENT_ID_GOOGLE` e `EMAIL_GOOGLE_GROUP` com os novos valores da OPM.
   - Implante como App da Web.

### Passo 5: Atualizar o Repositório GitHub
1. Faça um Fork ou Clone deste repositório.
2. Substitua o `CLIENT_ID_GOOGLE`, `SCRIPT_API_URL` e `GOOGLE_SCRIPT_URL` no `index.html` e `eventos/index.html`.
3. Configure o GitHub Pages na branch `main`.
4. (Opcional) Configure seu domínio próprio no arquivo `CNAME`.

---

## 7. Portal `zerog.com.br` e Módulo "Policial Padrão" (Atualização)

### 🌐 Mapa de URLs e Status de Publicação

| Sistema / Módulo | URL Planejada / Ativa | Hospedagem / Tecnologia | Status |
|---|---|---|---|
| **Portal Inicial (Hub ZeroG)** | `https://zerog.com.br/` *(ativo em [`https://zerog-hub.web.app/`](https://zerog-hub.web.app/))* | Firebase Hosting Multisite (`portal-zerog`, site `zerog-hub`) — Dev Bento Dark + Neon (`#57F2ED`/`#4AFFFA`), 4 categorias | ✅ No ar em `zerog-hub.web.app` / aguardando DNS `zerog.com.br` |
| **Categoria: Sistemas Policiais** | `https://zerog.com.br/policial` *(ativo em `/policial`)* | Firebase Hosting (`zerog-hub`) — tema Azul Petróleo PMMS | ✅ No ar em `zerog-hub.web.app/policial` |
| **Categoria: Projetos Pessoais** | `https://zerog.com.br/pessoais` *(ativo em `/pessoais`)* | Firebase Hosting (`zerog-hub`) — tema Verde Neon | ✅ No ar em `zerog-hub.web.app/pessoais` |
| **Categoria: Sistemas da Escola** | `https://zerog.com.br/escola` *(ativo em `/escola`)* | Firebase Hosting (`zerog-hub`) — tema Azul Neon | ✅ No ar em `zerog-hub.web.app/escola` |
| **Categoria: Projetos Comerciais** | `https://zerog.com.br/comerciais` *(ativo em `/comerciais`)* | Firebase Hosting (`zerog-hub`) — tema Âmbar/Dourado Neon | ✅ No ar em `zerog-hub.web.app/comerciais` (linka o AVA) |
| **Portal ZeroG — AVA de Aulas** | [`https://portal-zerog.web.app/login`](https://portal-zerog.web.app/login) *(futuro: `ava.zerog.com.br`)* | Firebase Hosting site padrão (`portal-zerog`) + Repo `ProjectSelus/PortalZeroG` + Firestore (`Users`, `Modulos`, `Lessons`, `Auditoria`) | ✅ No ar (preservado via Multisite) |
| **Resumo Diário da Viatura (Legado)** | [`https://relatorio.zerog.com.br/`](https://relatorio.zerog.com.br/) | GitHub Pages (`14cipm-oficial/form_whats`) — `CNAME -> projectselus.github.io` | ✅ Em Produção Vigente |
| **Escala & Solicitações de Serviço (SS) — Novo** | [`https://zerog.com.br/eventos`](https://zerog.com.br/eventos) *(redirect legado `/eventos/adm` → `/adm`)* | Firebase Hosting (`zerog-hub`, `public/eventos/index.html`) + Firebase Auth | ✅ Migrado |
| **Assunção & Resumo Diário (Unificado)** | [`https://zerog.com.br/assuncao`](https://zerog.com.br/assuncao) *(MODO_TESTE = true)* | Firebase Hosting (`zerog-hub`, `public/assuncao/index.html`) + API JSON `leitura_assuncao_servico` (`Index.html` GAS redireciona para cá) | ✅ Em Testes (`*_Teste`) |
| **Painel ADM Unificado** | [`https://zerog.com.br/adm`](https://zerog.com.br/adm) | Firebase Hosting (`zerog-hub`, `public/adm/index.html`) + Firebase Auth (`actiber@gmail.com`) | ✅ Implantado |
| **Policial Padrão (Gestão P3 & Auditoria)** | `https://zerog.com.br/policial-padrao` *(ativo em `zerog-hub.web.app/policial-padrao`)* | React + Vite + TypeScript (`policial-padrao`) buildado em `portal-zerog/public/policial-padrao/` + Firebase | ✅ No ar em `zerog-hub.web.app/policial-padrao` |
| **Policial Padrão — Placar da Tropa (Consulta)** | `https://zerog.com.br/policial-padrao/placar` *(ativo em `zerog-hub.web.app/policial-padrao/placar`)* | SPA React (`/placar`) com snapshot sanitizado + Login Google validado em `14cipm-geral@googlegroups.com` | ✅ No ar em `zerog-hub.web.app/policial-padrao/placar` |

### 🔥 Infraestrutura Firebase Compartilhada (`portal-zerog`)
* **Projeto Firebase:** `portal-zerog` (Plano Blaze — dentro das cotas diárias gratuitas do Firestore).
* **Banco Principal:** Cloud Firestore `(default)` na região `southamerica-east1` (São Paulo).
* **Isolamento de Coleções do Policial Padrão (prefixo `pp_`):**
  * `pp_config` (`regras`) — Pesos, corte de plantão (`08:00`) e listas de eventos.
  * `pp_efetivo` — Cadastro base do efetivo (`todo_efetivo`), sincronizado de forma incremental.
  * `pp_plantoes` — Turnos e guarnições embutidas (sincronização incremental + cadastro/edição manual na interface).
  * `pp_lotes_importacao` — Máquina de estados dos lotes importados e estornos.
  * `pp_eventos_pontuaveis` — Ocorrências deduplicadas (Abordagens, AITs, ARVs, CADG) com vínculo por turno.
  * `pp_ranking_publico` — Snapshots mensais sanitizados (`{YYYY-MM}` e `_indice`) para consulta leve da tropa em `/policial-padrao/placar` (sem matrícula, nome completo ou dados sensíveis).
* **Autenticação:** Firebase Authentication (`E-mail/Senha` para gestores P3 em `/policial-padrao`; `GoogleAuthProvider` + validação `14cipm-geral@googlegroups.com` para consulta da tropa em `/policial-padrao/placar`).

### 📌 Roadmap Planejado: Integração CPP PROMUSE (`cpp-controle-promuse-pm`) → Policial Padrão
* **Objetivo:** Substituir/complementar a apuração manual e do CADG para **Fiscalizações de MPU (`MPU_FISCALIZADA`)** usando diretamente o módulo **M13 (Relatórios)** do sistema `cpp-controle-promuse-pm` (projeto `cpp-promuse-pmms`).
* **Princípio de Sigilo (LGPD / ADR-0004):** O relatório exportado pelo PROMUSE para o Policial Padrão deve conter exclusivamente dados operacionais sanitizados (`ID_Evento`, `Data/Hora`, `OPM/Município`, `Equipe/Militares`, `Tipo`, `Houve_Descumprimento`, `Validado`), sem expor nomes de vítimas, endereços ou dados sigilosos do processo judicial.
* **Status:** Anotado para implementação conjunta após a conclusão do M12/M13 no `cpp-controle-promuse-pm` (enquanto isso, o Policial Padrão aceita tanto o CADG quanto Lançamentos Manuais Avulsos na aba Auditoria).
