# 🌐 Antigravity — Tradução para Português do Brasil (PT-BR) 🇧🇷

[![Versão](https://img.shields.io/github/v/release/Emertels/Antigravity-Traducao-PTBR?label=Tradu%C3%A7%C3%A3o&style=for-the-badge&color=blue)](https://github.com/Emertels/Antigravity-Traducao-PTBR/releases)
[![Idioma](https://img.shields.io/badge/Idioma-Portugu%C3%AAs%20(Brasil)-green?style=for-the-badge)](https://github.com/Emertels/Antigravity-Traducao-PTBR)
[![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-purple?style=for-the-badge)](LICENSE)
[![Plataforma](https://img.shields.io/badge/Plataforma-Windows%20x64-0078D6?style=for-the-badge)](https://github.com/Emertels/Antigravity-Traducao-PTBR/releases)

> [!IMPORTANT]
> ### 🎄 Aviso Importante: Suporte Nativo a 30 Idiomas!
> **O Google Antigravity agora conta com suporte oficial e nativo a 30 idiomas (lançado no Natal de 2026), incluindo Português do Brasil (`pt-BR`).**
>
> **Não é mais necessário instalar este pacote de tradução.** Basta atualizar o seu Antigravity para a versão mais recente e selecionar o idioma desejado diretamente nas configurações oficiais do aplicativo.
>
> Este repositório permanece disponível apenas como arquivo histórico para versões anteriores. Obrigado a todos que usaram e apoiaram o projeto!

Pacote portátil de tradução e localização completa do **Antigravity** para **Português do Brasil (`pt-BR`)**, desenvolvido por **Emerson Teles**. A localização abrange todo o núcleo Electron (`app.asar`), a interface gráfica web (`web-bundle`), diálogos de permissão, Paleta de Comandos (`Ctrl+Shift+P`), Customizações, Automações, menus nativos do Windows, bandeja do sistema e os painéis laterais integrados (**Swarm Board**, **Android Device Hub**, **Compose Preview** e **Visualizador Biomolecular Mol\***).

---

## 🎥 Vídeo Tutorial & Demonstração

<p align="center">
  <a href="https://www.youtube.com/watch?v=jZhrmjrK5p4" target="_blank">
    <img src="https://img.youtube.com/vi/jZhrmjrK5p4/maxresdefault.jpg" alt="Vídeo Tutorial da Tradução Antigravity no YouTube" width="95%">
  </a>
</p>

---

## 📸 Demonstração Visual

<p align="center">
  <img src="assets/antigravity_chat_ptbr.png" alt="Interface Principal e Chat do Antigravity em Português" width="95%">
  <br>
  <em>Interface Principal, navegação, modelos e chat 100% em Português do Brasil</em>
</p>

<p align="center">
  <img src="assets/antigravity_config_ptbr.png" alt="Painel de Configurações Traduzido" width="95%">
  <br>
  <em>Painel de Configurações, Segurança, Execução, Permissões e Ferramentas totalmente localizado</em>
</p>

---

## 📋 Índice

1. [Sobre o Pacote](#-sobre-o-pacote)
2. [O que Foi Traduzido](#-o-que-foi-traduzido)
3. [Estrutura da Pasta](#-estrutura-da-pasta)
4. [Como Instalar (em 2 cliques)](#-como-instalar-em-2-cliques)
5. [Como Restaurar o Original de Fábrica](#-como-restaurar-o-original-de-fábrica)
6. [Sistema de Backup Modular e Segurança](#-sistema-de-backup-modular-e-segurança)
7. [Diretórios no Computador](#-diretórios-no-computador)
8. [Padrão de Terminologia Oficial](#-padrão-de-terminologia-oficial)
9. [Histórico de Versões](#-histórico-de-versões)
11. [Sobre o Autor](#-sobre-o-autor)

---

## 🌟 Sobre o Pacote

Este pacote foi arquitetado para oferecer uma experiência nativa em português do Brasil, com segurança total para a sua instalação:

- **📦 Portátil e Autônomo:** Inclui runtime portátil do Node.js e pode ser executado diretamente de qualquer pasta (`Downloads`, `Área de Trabalho`, `C:\Projetos`, pen drive ou HD externo), sem exigir conexão com a internet nem dependências instaladas.
- **🔧 Patcher Dinâmico Sem Downgrade:** Detecta automaticamente a versão instalada do Antigravity, preserva integralmente o número oficial da compilação e valida a estrutura do aplicativo antes de aplicar qualquer modificação.
- **🚀 Execução Segura e Desacoplada:** O lançador integrado inicia o Antigravity em processo independente, mantendo o ambiente estável ao fechar o terminal do instalador.
- **🤖 Proteção do Motor dos Agentes:** Preserva os processos em segundo plano do `language_server.exe` para não interromper agentes em andamento.
- **🛡️ Blindagem dos Editores:** Os componentes de edição rica (Monaco, Lexical e Slate) são protegidos contra substituições acidentais no DOM, preservando código, prompts e terminais intactos.

---

## 🎯 O que Foi Traduzido

| Área | Elementos Traduzidos |
| :--- | :--- |
| **Boas-Vindas & Autenticação** | Tela inicial, saudações dinâmicas, login Google / Workspace, assistente inicial (*onboarding*) e termos de uso. |
| **Barra Lateral & Histórico** | *"Nova conversa"*, *"Histórico de conversas"*, *"Tarefas agendadas"*, *"Projetos"*, *"Fixados"*, *"Recentes"*, tempo relativo por extenso e filtros. |
| **Chat, Modelos & Planos** | Prompts, respostas, processos de pensamento, botões de ação (*Enviar*, *Parar*, *Pular*), níveis de raciocínio (*Baixo*, *Médio*, *Alto*, *Extra alto*), cotas de uso e cartões de assinatura. |
| **Permissões & Modos de Execução** | Seletor de permissões (*Solicitar revisão*, *Padrão*, *Verificado*, *Automático*, *Turbo*), solicitações de terminal, scripts e comandos aprovados. |
| **Paleta de Comandos (`Ctrl+Shift+P`)** | Todos os comandos centrais, categorias (*Comandos*, *Arquivos*, *Conversas*, *Projetos*), busca rápida e atalhos com teclas protegidas (`<kbd>`). |
| **Customizações, Skills & Marketplace** | Guias de Regras, Habilidades (*Skills*), Servidores MCP, Contas de Plugins, permissões granulares e descrições do Marketplace. |
| **Painéis Laterais (Sidecars)** | Tradução dedicada para **Swarm Board**, **Android Device Hub**, **Android Compose Preview** e **Visualizador Biomolecular (Mol\*)**. |
| **Navegador Interno & Áudio/Voz** | Barra de navegação, *Drawer de Downloads*, rascunhos de comentários, seletor de microfone, gravação e transcrição ao vivo. |
| **Menus Nativos & Bandeja (Tray)** | Barra superior (*Arquivo*, *Editar*, *Exibir*, *Janela*, *Ajuda*), menus de contexto nativos e status da bandeja do Windows. |
| **WSL & Diagnósticos** | Mensagens de instalação/download WSL e alertas diagnósticos de rede, limite ou reconexão. |

---

## 📂 Estrutura da Pasta

```text
Antigravity-Traducao-PTBR/
├── Instalar-Traducao.bat         # Atalho rápido: aplique a tradução com 2 cliques
├── Restaurar-Original.bat        # Atalho rápido: volte ao original de fábrica em 1 clique
├── aplicar-traducao.ps1          # Script mestre PowerShell de instalação e cache
├── restaurar-original.ps1        # Script de restauração modular e limpeza segura
├── Find-Installations.ps1        # Localizador inteligente de instalações do Antigravity
├── patch-antigravity.cjs         # Motor dinâmico de patch no app.asar e WSL
├── sync-biomolecular-sidecar.ps1 # Sincronizador de tradução do Visualizador Biomolecular
├── sync-android-sidecars.ps1     # Sincronizador dos painéis Android
├── sync-swarm-sidecar.ps1        # Sincronizador do painel Swarm Board
├── web-bundle/                   # Interface gráfica web localizada para PT-BR
├── biomolecular-sidecar/         # Ativos localizados do Visualizador Biomolecular
├── runtime/                      # Runtime portátil Node.js (Windows x64)
├── tools/                        # Scripts de auditoria e verificação de integridade
└── LEIA-ME.txt                   # Guia rápido em texto puro
```

---

## 🚀 Como Instalar (em 2 cliques)

1. Acesse a aba oficial de [**Releases**](https://github.com/Emertels/Antigravity-Traducao-PTBR/releases) e baixe o pacote portátil mais recente (`Antigravity-Traducao-PTBR-v...-Portable.zip`).
2. Extraia todo o conteúdo do ZIP para uma pasta de sua preferência (ex.: `C:\Programas\Antigravity-Traducao-PTBR`).
3. Dê um duplo clique no arquivo:
   ```cmd
   Instalar-Traducao.bat
   ```
   *(Não é necessário fechar o Antigravity manualmente antes: o instalador detecta e encerra a interface de forma segura antes de aplicar a tradução).*
4. Ao concluir, pressione `S` para abrir o **Antigravity** já traduzido para Português do Brasil.

> [!NOTE]
> **Atualizações do aplicativo:** Sempre que o Antigravity receber uma atualização oficial, os arquivos originais serão reinstalados pelo próprio aplicativo. Para manter o programa em português, basta executar o `Instalar-Traducao.bat` novamente ou baixar a versão mais recente nas [**Releases**](https://github.com/Emertels/Antigravity-Traducao-PTBR/releases).

---

## 🔄 Como Restaurar o Original de Fábrica

Para retornar o **Antigravity** exatamente ao estado original em inglês:

1. Dê um duplo clique no arquivo:
   ```cmd
   Restaurar-Original.bat
   ```
2. O restaurador identificará a versão instalada, recuperará o backup original salvo em `_backups\<versão>\app.asar`, reverterá os painéis laterais e limpará o cache da interface.
3. Seu Antigravity voltará ao padrão original de fábrica instantaneamente.

---

## 🛡️ Sistema de Backup Modular e Segurança

- **Backup de Fábrica por Versão:** Antes de qualquer alteração, uma cópia exata do `app.asar` e do executável originais é salva em `<pasta-do-Antigravity>\_backups\<versão>\`.
- **Proteção contra Sobrescrita:** Backups originais nunca são substituídos por arquivos já traduzidos em execuções repetidas.
- **Reaplicação Idempotente:** Executar o instalador novamente verifica a integridade dos arquivos e permite atualizar apenas os pacotes modificados com total segurança.
- **Fallback Automático nos Sidecars:** Caso atualizações removam backups locais de plugins, o pacote contém cópias limpas de referência para garantir reversão integral ao inglês.

---

## 📍 Diretórios no Computador

- **Diretório do Aplicativo:** `%LOCALAPPDATA%\Programs\antigravity\`
- **Diretório de Recursos Electron:** `%LOCALAPPDATA%\Programs\antigravity\resources\`
- **Pasta Segura de Backup Original:** `%LOCALAPPDATA%\Programs\antigravity\_backups\`
- **Diretório de Dados e Configurações:** `%USERPROFILE%\.gemini\antigravity\`

---

## 📐 Padrão de Terminologia Oficial

Este pacote segue os padrões consistentes de naturalidade e clareza técnica adotados por **Emerson Teles**:

- **"aplicativo" / "aplicativos"** — Padronizado em toda a interface (evitando anglicismos como *"app"* isolado).
- **"tokens"** — Mantido no termo técnico consagrado (sem traduções artificiais como *"fichas"*).
- **"Direcionar"** — Tradução precisa para a função *Steer*.
- **"ativar" / "desativar"** — Adotado de forma consistente no lugar de *"habilitar / desabilitar"*.
- **"espaço de trabalho"** — Tradução padronizada para *workspace*.
- **Swarm** — Mantido como termo técnico original na interface do painel *Swarm Board*.

---

## 📝 Histórico de Versões

Para acompanhar todas as novidades, versões compatíveis e correções detalhadas de cada lançamento, consulte a aba oficial de [**Releases**](https://github.com/Emertels/Antigravity-Traducao-PTBR/releases) ou o arquivo [CHANGELOG.md](CHANGELOG.md).

---


## 👨‍💻 Sobre o Autor

Desenvolvido e mantido por **Emerson Teles** (conhecido na comunidade como **Emertels**).

Entusiasta de tecnologia, informática, jogos, manutenção de sistemas e tradução/localização de softwares para Português do Brasil (PT-BR). Desenvolvedor focado em utilitários práticos, ferramentas de produtividade, automação inteligente em PowerShell e soluções completas de localização técnica que aproximam ferramentas modernas do público brasileiro.

### 🛠️ Projetos & Contribuições

- [AI-Chat-Vault](https://github.com/Emertels/AI-Chat-Vault) — Backup portátil e recuperação de conversas locais de 20+ ferramentas e assistentes de IA.
- [Antigravity — Tradução PT-BR](https://github.com/Emertels/Antigravity-Traducao-PTBR) — Localização completa do Antigravity Desktop para Português do Brasil.
- [ASUS Network Monitor](https://github.com/Emertels/ASUS-Network-Monitor) — Monitor de rede e diagnóstico térmico em tempo real para roteadores ASUS no Windows e Android.
- [Codex Router — Tradução PT-BR](https://github.com/Emertels/CodexRouter-Traducao-PTBR) — Pacote de tradução e localização do Codex Router Control Center em PT-BR.
- [Cursor AI — Tradução PT-BR](https://github.com/Emertels/Cursor-Traducao-PTBR) — Localização completa e profunda do Cursor AI para Português do Brasil.
- [Devin AI — Tradução PT-BR](https://github.com/Emertels/Devin-Traducao-PTBR) — Tradução e localização completa do Devin Desktop para Português do Brasil.
- [GPU Tweak III — Tradução PT-BR](https://github.com/Emertels/GPU-Tweak-III-Traducao-PTBR) — Tradução em português brasileiro e instalador automatizado para ASUS GPU Tweak III.
- [ICSee Desktop Viewer](https://github.com/Emertels/ICSee-Desktop-Viewer) — Aplicativo desktop moderno e portátil para visualização e controle de câmeras ICSee e ONVIF no Windows.
- [Microsoft Photos Fix](https://github.com/Emertels/Microsoft-Photos-Fix) — Solução definitiva em PowerShell e C# para rota de inicialização rápida e visualização no app Fotos do Windows.
- [Nocturne Dock](https://github.com/Emertels/NocturneDock) — Dock moderno, portátil e minimalista para Windows com múltiplos docks independentes.
- [PSBBN-Translator](https://github.com/Emertels/PSBBN-Translator) — Suíte corporativa de tradução e localização para o PSBBN Definitive Project (PlayStation 2) em 40 idiomas.
- [Silent Hill 4: The Room — Tradução PT-BR](https://github.com/Emertels/Silent-Hill-4-The-Room-Traducao-PTBR) — Tradução completa e definitiva em português brasileiro para PC.
- [Silent Hill: Homecoming — Tradução PT-BR](https://github.com/Emertels/Silent-Hill-Homecoming-Traducao-PTBR) — Tradução e revisão completa do jogo para PC em português brasileiro.
- [Suite-Emuladores](https://github.com/Emertels/Suite-Emuladores) — Suíte inteligente em PowerShell para download e atualização autônoma de 56 emuladores e frontends no Windows.
- [Xbox 360 Controller Calibration Tool](https://github.com/Emertels/Xbox-360-Controller-Calibration-Tool) — Ferramenta profissional para calibração avançada de controles Xbox 360 no Windows.
- [ZCode — Tradução PT-BR](https://github.com/Emertels/ZCode-Traducao-PTBR) — Tradução e localização completa do ZCode Desktop para Português do Brasil.

### 🌐 Conecte-se comigo & Comunidades Oficiais

<div align="left">

[![GitHub](https://img.shields.io/badge/GitHub-Emertels-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/emertels)
[![Website](https://img.shields.io/badge/Website-Emerson_Teles-0070F3?style=for-the-badge&logo=googlechrome&logoColor=white)](https://emertels.github.io)
[![Discord](https://img.shields.io/badge/Discord-Emertels%20Server-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://emertels.github.io/discord)
[![X / Twitter](https://img.shields.io/badge/X_Twitter-@emertels-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/emertels)
[![YouTube](https://img.shields.io/badge/YouTube-Emerson_Teles-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@emersonteles2379)
[![Telegram](https://img.shields.io/badge/Telegram-Aplicativos%20Mods-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/apksmodsandroid)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Apoiar%20Projeto-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white)](https://ko-fi.com/emertels)

</div>
