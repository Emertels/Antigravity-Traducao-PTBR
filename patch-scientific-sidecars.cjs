const fs = require("fs");
const path = require("path");

const mode = process.argv[2] || "install"; // install | restore
const agyDir = process.argv[3] || "";
const home = process.env.USERPROFILE || process.env.HOME || "";

function findSidecarDirs(pluginName, sidecarName) {
  const results = [];
  const active = path.join(home, ".gemini", "config", "plugins", pluginName, "sidecars", sidecarName);
  if (fs.existsSync(active)) results.push({ key: `active-${pluginName}-${sidecarName}`, dir: active });
  const cacheRoot = path.join(home, ".gemini", "antigravity", "cache", "marketplaces");
  if (fs.existsSync(cacheRoot)) {
    for (const mkt of fs.readdirSync(cacheRoot)) {
      const pBase = path.join(cacheRoot, mkt, "plugins", pluginName);
      if (!fs.existsSync(pBase)) continue;
      for (const ver of fs.readdirSync(pBase)) {
        const sc = path.join(pBase, ver, "sidecars", sidecarName);
        if (fs.existsSync(sc)) results.push({ key: `cache-${mkt}-${pluginName}-${ver}-${sidecarName}`, dir: sc });
      }
    }
  }
  return results;
}

function backupAndPatch(key, filePath, transformFn) {
  if (!fs.existsSync(filePath)) return false;
  const rel = path.basename(filePath);
  const backupDir = agyDir ? path.join(agyDir, "_backups", "scientific-sidecars", key) : "";
  const backupFile = backupDir ? path.join(backupDir, rel) : "";

  if (mode === "restore") {
    if (backupFile && fs.existsSync(backupFile)) {
      fs.copyFileSync(backupFile, filePath);
      return true;
    }
    return false;
  }

  let baseContent;
  if (backupFile && fs.existsSync(backupFile)) {
    baseContent = fs.readFileSync(backupFile, "utf8");
  } else {
    baseContent = fs.readFileSync(filePath, "utf8");
    if (backupDir) {
      fs.mkdirSync(backupDir, { recursive: true });
      fs.writeFileSync(backupFile, baseContent, "utf8");
    }
  }

  const nextContent = transformFn(baseContent);
  if (nextContent !== fs.readFileSync(filePath, "utf8")) {
    fs.writeFileSync(filePath, nextContent, "utf8");
    return true;
  }
  return false;
}

function replaceStrings(text, pairs) {
  let out = text;
  for (const [en, pt] of pairs) {
    out = out.split(JSON.stringify(en)).join(JSON.stringify(pt));
  }
  return out;
}

function replaceRaw(text, pairs) {
  let out = text;
  for (const [en, pt] of pairs) {
    out = out.split(en).join(pt);
  }
  return out;
}

const CITATIONS_RAW = [
  [">\n            References\n          </agys-tab>", ">\n            Referências\n          </agys-tab>"],
  [">\n            Claims\n          </agys-tab>", ">\n            Afirmações\n          </agys-tab>"],
  ['<div class="empty-state">No references match the selected filters.</div>', '<div class="empty-state">Nenhuma referência corresponde aos filtros selecionados.</div>'],
  ["${i.reviewed} of ${i.total} reviewed", "${i.reviewed} de ${i.total} revisadas"],
  ["${t} of ${i} reviewed", "${t} de ${i} revisadas"],
  [':"\\u2013"} of ${a}', ':"\\u2013"} de ${a}'],
  ['label:`Mark all ${this.isClaims?"supported":"correct"} as reviewed`', 'label:`Marcar todas as ${this.isClaims?"comprovadas":"corretas"} como revisadas`'],
  ['class="page-indicator">Page ${this.currentPage}', 'class="page-indicator">Página ${this.currentPage}']
];

const DATASET_RAW = [
  ['<div class="empty">No run progress yet.</div>', '<div class="empty">Nenhum progresso de execução ainda.</div>']
];

const BIOMOL_RAW = [
  ["L`Representation`", "L`Representação`"],
  ["L`Components`", "L`Componentes`"],
  ["L`Select &amp; customize`", "L`Selecionar e personalizar`"],
  ['class="bm-label">Select</span>', 'class="bm-label">Selecionar</span>'],
  ['class="bm-field-label">Color</div>', 'class="bm-field-label">Cor</div>'],
  ['for="bm-note-input">Annotation\n          <span class="bm-optional">(optional)</span>', 'for="bm-note-input">Anotação\n          <span class="bm-optional">(opcional)</span>'],
  [">Save</agys-button>", ">Salvar</agys-button>"],
  ["L`Selections (<span", "L`Seleções (<span"],
  ['tooltip="Upload local PDB/CIF file from disk"', 'tooltip="Enviar arquivo PDB/CIF local do disco"'],
  [">\n              Upload\n            </agys-button>", ">\n              Enviar\n            </agys-button>"]
];

const CITATIONS_PAIRS = [
  ["All", "Todos"],
  ["Clear reviewed marks", "Limpar marcações de revisão"],
  ["Citations Viewer", "Visualizador de Citações"],
  ["Manuscript PDF", "PDF do Manuscrito"],
  ["References", "Referências"],
  ["Claims", "Afirmações"],
  ["No references match the selected filters.", "Nenhuma referência corresponde aos filtros selecionados."],
  ["Major inconsistency", "Inconsistência grave"],
  ["Minor inconsistency", "Inconsistência leve"],
  ["Major", "Grave"],
  ["Minor", "Leve"],
  ["Correct", "Correto"],
  ["Skipped", "Ignorado"],
  ["Supported", "Comprovado"],
  ["Inconclusive", "Inconclusivo"],
  ["No full text", "Sem texto completo"],
  ["No text", "Sem texto"],
  ["Manuscript not loaded.", "Manuscrito não carregado."],
  ["Mark as not reviewed", "Marcar como não revisado"],
  ["Mark as reviewed", "Marcar como revisado"],
  ["Back to manuscript", "Voltar ao manuscrito"],
  ["Format reference", "Formatar referência"],
  ["Citation styles", "Estilos de citação"],
  ["Dismiss", "Dispensar"],
  ["Title", "Título"],
  ["Authors", "Autores"],
  ["Year", "Ano"],
  ["Journal", "Periódico"],
  ["Pages", "Páginas"],
  ["Reference style copied!", "Estilo de referência copiado!"],
  ["Open source", "Abrir fonte"],
  ["Upload PDF", "Enviar PDF"],
  ["Upload Replacement PDF", "Enviar PDF substituto"],
  ["Retry Upload", "Tentar envio novamente"],
  ["Only PDF files (.pdf) are supported.", "Somente arquivos PDF (.pdf) são suportados."],
  ["No fact-checked claims.", "Nenhuma afirmação verificada."],
  ["No claims match current filters.", "Nenhuma afirmação corresponde aos filtros atuais."],
  ["Reviewed", "Revisado"],
  ["Attributed claim", "Afirmação atribuída"],
  ["Attributed claims", "Afirmações atribuídas"],
  ["Previous evidence snippet", "Trecho de evidência anterior"],
  ["Previous snippet", "Trecho anterior"],
  ["Next evidence snippet", "Próximo trecho de evidência"],
  ["Next snippet", "Próximo trecho"],
  ["See evidence in source", "Ver evidência na fonte"]
];

const DATASET_PAIRS = [
  ["Curated Dataset Viewer", "Visualizador de Datasets Curados"],
  ["Data Table", "Tabela de Dados"],
  ["Pipeline", "Pipeline"],
  ["Papers", "Artigos"],
  ["Idle", "Ocioso"],
  ["No run progress yet.", "Nenhum progresso de execução ainda."],
  ["Search", "Pesquisar"],
  ["Retrieve", "Recuperar"],
  ["Extract", "Extrair"],
  ["Validate", "Validar"],
  ["Find papers", "Buscar artigos"],
  ["Get full text", "Obter texto completo"],
  ["Extract records", "Extrair registros"],
  ["Check the dataset", "Verificar conjunto de dados"],
  ["Working", "Trabalhando"],
  ["Waiting for you", "Aguardando você"],
  ["Agent idle", "Agente ocioso"],
  ["Subagents running", "Subagentes em execução"],
  ["Stalled", "Parado"],
  ["Done", "Concluído"],
  ["Error", "Erro"],
  ["The curation run reported an error.", "A execução da curadoria relatou um erro."],
  ["Ready", "Pronto"],
  ["Running", "Em execução"],
  ["Loading", "Carregando"],
  ["Source Text", "Texto da Fonte"],
  ["Source PDF", "PDF da Fonte"],
  ["See less", "Ver menos"],
  ["Whole row", "Linha inteira"],
  ["Source", "Fonte"],
  ["Figure", "Figura"],
  ["PDF text", "Texto do PDF"],
  ["PDF table", "Tabela do PDF"],
  ["Supplement table", "Tabela suplementar"],
  ["Supplement text", "Texto suplementar"],
  ["XML text", "Texto XML"]
];

const BIOMOL_PAIRS = [
  ["Viewer initialisation failed", "Falha ao inicializar o visualizador"],
  ["Dismiss", "Dispensar"],
  ["Representation", "Representação"],
  ["Cartoon", "Cartoon"],
  ["Stick", "Bastão"],
  ["Sphere", "Esfera"],
  ["Surface", "Superfície"],
  ["Line", "Linha"],
  ["Components", "Componentes"],
  ["Waters", "Águas"],
  ["Sugars", "Açúcares"],
  ["Ligands", "Ligantes"],
  ["Sidechains", "Cadeias laterais"],
  ["Select & customize", "Selecionar e personalizar"],
  ["Select", "Selecionar"],
  ["Residue", "Resíduo"],
  ["Chain", "Cadeia"],
  ["Select residues, use SHIFT click to select a range, CTRL / CMD click to add or remove", "Selecione resíduos; use SHIFT + clique para um intervalo ou CTRL / CMD + clique para adicionar/remover"],
  ["Color", "Cor"],
  ["Annotation", "Anotação"],
  ["(optional)", "(opcional)"],
  ["Enter annotation", "Digite a anotação"],
  ["Save", "Salvar"],
  ["Selections", "Seleções"],
  ["No selections yet", "Nenhuma seleção ainda"],
  ["Upload", "Enviar"],
  ["-- No structure files in this conversation --", "-- Nenhum arquivo de estrutura nesta conversa --"]
];

let changed = 0;
for (const target of findSidecarDirs("scientific-literature", "citations_viewer")) {
  if (backupAndPatch(target.key, path.join(target.dir, "sidecar.json"), t => replaceStrings(t, [["Citations Viewer", "Visualizador de Citações"]]))) changed++;
  if (backupAndPatch(target.key, path.join(target.dir, "dist", "main.js"), t => replaceRaw(replaceStrings(t, CITATIONS_PAIRS), CITATIONS_RAW))) changed++;
}
for (const target of findSidecarDirs("scientific-literature", "curated_dataset_viewer")) {
  if (backupAndPatch(target.key, path.join(target.dir, "sidecar.json"), t => replaceStrings(t, [["Curated Dataset Viewer", "Visualizador de Datasets Curados"]]))) changed++;
  if (backupAndPatch(target.key, path.join(target.dir, "dist", "main.js"), t => replaceRaw(replaceStrings(t, DATASET_PAIRS), DATASET_RAW))) changed++;
}
for (const target of findSidecarDirs("structural-biology", "biomolecular_structure_viewer")) {
  // Only patch if not already translated by sync-biomolecular-sidecar.ps1
  const mainPath = path.join(target.dir, "dist", "main.js");
  if (fs.existsSync(mainPath)) {
    if (backupAndPatch(target.key, mainPath, t => replaceRaw(replaceStrings(t, BIOMOL_PAIRS), BIOMOL_RAW))) changed++;
  }
}

console.log(mode === "restore"
  ? `[OK] Sidecars científicos restaurados (${changed} arquivo(s)).`
  : `[OK] Sidecars científicos atualizados (${changed} arquivo(s)).`);
