param(
    [ValidateSet('Install', 'Restore')]
    [string]$Mode = 'Install',
    [string]$AntigravityInstallDir = ''
)

$ErrorActionPreference = 'Stop'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$swarmDir = Join-Path $env:USERPROFILE '.gemini\antigravity\builtin\plugins\swarm\sidecars\swarm_board'
if (-not (Test-Path -LiteralPath $swarmDir -PathType Container)) {
    return $false
}

$backupDir = if ($AntigravityInstallDir) {
    Join-Path $AntigravityInstallDir '_backups\swarm_board'
} else {
    Join-Path $swarmDir '.ptbr_backup'
}

$targets = @('index.html', 'app.js')

if ($Mode -eq 'Restore') {
    $restored = $false
    foreach ($f in $targets) {
        $bak = Join-Path $backupDir $f
        $live = Join-Path $swarmDir $f
        if ((Test-Path -LiteralPath $bak -PathType Leaf) -and (Test-Path -LiteralPath $live -PathType Leaf)) {
            $bakHash = (Get-FileHash -LiteralPath $bak -Algorithm SHA256).Hash
            $liveHash = (Get-FileHash -LiteralPath $live -Algorithm SHA256).Hash
            if ($bakHash -ne $liveHash) {
                Copy-Item -LiteralPath $bak -Destination $live -Force
                $restored = $true
            }
        }
    }
    if ($restored) {
        Write-Host '    -> Painel Swarm restaurado ao original.' -ForegroundColor Green
    }
    return $restored
}

# Mode -eq 'Install'
New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
foreach ($f in $targets) {
    $live = Join-Path $swarmDir $f
    $bak = Join-Path $backupDir $f
    if ((Test-Path -LiteralPath $live -PathType Leaf) -and -not (Test-Path -LiteralPath $bak -PathType Leaf)) {
        Copy-Item -LiteralPath $live -Destination $bak
    }
}

$indexPath = Join-Path $swarmDir 'index.html'
$appPath = Join-Path $swarmDir 'app.js'

if (Test-Path -LiteralPath $indexPath -PathType Leaf) {
    $html = [IO.File]::ReadAllText($indexPath, [Text.Encoding]::UTF8)
    $htmlMap = [ordered]@{
        "Looking for this conversation's swarm…" = 'Procurando o swarm desta conversa…'
        'title="Updates automatically"' = 'title="Atualiza automaticamente"'
        '>Live<' = '>Ao vivo<'
        '>Overview<' = '>Visão geral<'
        '>Board<' = '>Quadro<'
        '>Members<' = '>Membros<'
        '>Graph<' = '>Grafo<'
        '>Raw<' = '>Bruto<'
        ("overview · from the narrator" + [char]0x2019 + "s notes") = 'visão geral · das notas do narrador'
        (">Narrator" + [char]0x2019 + "s page<") = '>Página do narrador<'
        'Want this view different? Tell the coordinator.' = 'Quer esta visualização diferente? Peça ao coordenador.'
        '>Open coordinator chat<' = '>Abrir chat do coordenador<'
        'placeholder="Search"' = 'placeholder="Pesquisar"'
        'aria-label="Search posts"' = 'aria-label="Pesquisar publicações"'
        'title="Filters"' = 'title="Filtros"'
        'aria-label="Filters"' = 'aria-label="Filtros"'
        '>From anyone<' = '>De qualquer pessoa<'
        '>To anyone<' = '>Para qualquer pessoa<'
        '>All channels<' = '>Todos os canais<'
        '>Follow<' = '>Seguir<'
        '>Latest<' = '>Mais recentes<'
        '>Hide inactive<' = '>Ocultar inativos<'
        '>Expand @all<' = '>Expandir @all<'
        '>Even pacing<' = '>Ritmo uniforme<'
        '>Real-time gaps<' = '>Intervalos reais<'
        '>Export GIF<' = '>Exportar GIF<'
        'title="Copy to clipboard"' = 'title="Copiar para a área de transferência"'
        '>Copy<' = '>Copiar<'
        '>No swarm in this conversation<' = '>Nenhum swarm nesta conversa<'
        '>Watching for a swarm<' = '>Aguardando por um swarm<'
        'Right-click image to save, or open in a new tab.' = 'Clique com o botão direito na imagem para salvar ou abra em uma nova aba.'
        '>Open in new tab<' = '>Abrir em nova aba<'
    }
    foreach ($k in $htmlMap.Keys) {
        $html = $html.Replace($k, $htmlMap[$k])
    }
    [IO.File]::WriteAllText($indexPath, $html, $utf8NoBom)
}

if (Test-Path -LiteralPath $appPath -PathType Leaf) {
    $js = [IO.File]::ReadAllText($appPath, [Text.Encoding]::UTF8)
    $js = $js -replace "'Swarms started in this conversation appear here automatically, with their board,\s*'\s*\+\s*'members and @mention graph\. Start one with <code>/swarm</code>\.'", "'Swarms iniciados nesta conversa aparecem aqui automaticamente, com seu quadro, membros e grafo de @menções. Inicie um com <code>/swarm</code>.'"
    $js = $js -replace "'Open this pane from a conversation to see its swarm\. Swarms started there\s*'\s*\+\s*'appear here automatically; start one with <code>/swarm</code>\.'", "'Abra este painel a partir de uma conversa para ver o swarm dela. Swarms iniciados lá aparecem aqui automaticamente; inicie um com <code>/swarm</code>.'"
    [IO.File]::WriteAllText($appPath, $js, $utf8NoBom)
}

Write-Host '    [OK] Painel Swarm traduzido (mantendo o termo Swarm).' -ForegroundColor Green
return $true
