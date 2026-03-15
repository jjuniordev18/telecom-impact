// ================== DADOS ==================
const SEED = [
    {
        "id": "ATV-001",
        "tipoAtivo": "Torre",
        "nomeAtivo": "TORRE IG. BAHIA",
        "tag": null,
        "denominacao": "TORRE IG. BAHIA",
        "localInstalacao": "COAL-INF-FAC-TELE-AB_01-TORRE001",
        "inMina": false,
        "nomeMina": "IG BAHIA",
        "linhaId": null,
        "chaveFacaId": "SF-1000-19",
        "trafoId": "TF-1000-13",
        "escavadeirasIds": null,
        "possuiGerador": true,
        "geradorAutomatizado": true,
        "tipoBackupEnergia": null,
        "coords": null,
        "keys": ["chave::SF-1000-19", "trafo::TF-1000-13"]
    },
    {
        "id": "ATV-002",
        "tipoAtivo": "Poste",
        "nomeAtivo": "POSTE N4E-EN",
        "tag": "TRVO1",
        "denominacao": "POSTE N4E-EN",
        "localInstalacao": "FECJ-APD-TEL-PST-CKS_PST001-TW001",
        "inMina": true,
        "nomeMina": "N4EEN",
        "linhaId": null,
        "chaveFacaId": "SF-1120KN-1714",
        "trafoId": "TF-1120KN-613",
        "escavadeirasIds": ["2010"],
        "possuiGerador": true,
        "geradorAutomatizado": true,
        "tipoBackupEnergia": null,
        "coords": null,
        "keys": ["chave::SF-1120KN-1714", "trafo::TF-1120KN-613"]
    },
    {
        "id": "ATV-003",
        "tipoAtivo": "Torre",
        "nomeAtivo": "POSTE N5EN",
        "tag": "TRVP1",
        "denominacao": "POSTE N5EN",
        "localInstalacao": "FECJ-APD-TEL-PST-CKS_PST002-TW001",
        "inMina": false,
        "nomeMina": "N5EN",
        "linhaId": null,
        "chaveFacaId": "SF-1120KN-0620",
        "trafoId": "TF-1120KN-622",
        "escavadeirasIds": ["2007", "2009", "1002"],
        "possuiGerador": false,
        "geradorAutomatizado": false,
        "tipoBackupEnergia": null,
        "coords": null,
        "keys": ["chave::SF-1120KN-0620", "trafo::TF-1120KN-622"]
    },
    {
        "id": "ATV-004",
        "tipoAtivo": "Poste",
        "nomeAtivo": "POSTE CAVA 04",
        "tag": "TRVS1",
        "denominacao": "POSTE CAVA 04",
        "localInstalacao": "FECJ-APD-TEL-PST-CKS_PST005-TW001",
        "inMina": true,
        "nomeMina": "N4WS",
        "linhaId": "LT2010",
        "chaveFacaId": "SF-1120KN-1779",
        "trafoId": "TF-1120KN-689",
        "escavadeirasIds": ["0904", "0906", "0902", "0905", "0907"],
        "possuiGerador": true,
        "geradorAutomatizado": true,
        "tipoBackupEnergia": null,
        "coords": null,
        "keys": ["linha::LT2010", "chave::SF-1120KN-1779", "trafo::TF-1120KN-689"]
    },
    {
        "id": "ATV-005",
        "tipoAtivo": "Shelter",
        "nomeAtivo": "SHELTER MINA N4WS",
        "tag": "SH01",
        "denominacao": "SHELTER MINA N4WS",
        "localInstalacao": "FECJ-APD-TEL-CKS-N4WS-SHELTER01",
        "inMina": true,
        "nomeMina": "N4WS",
        "linhaId": "LT2010",
        "chaveFacaId": "SF-1120KN-1779",
        "trafoId": "TF-1120KN-689",
        "escavadeirasIds": ["0904", "0906", "0902", "0905", "0907"],
        "possuiGerador": true,
        "geradorAutomatizado": false,
        "tipoBackupEnergia": "Bateria",
        "coords": null,
        "keys": ["linha::LT2010", "chave::SF-1120KN-1779", "trafo::TF-1120KN-689"]
    },
    {
        "id": "ATV-006",
        "tipoAtivo": "COW",
        "nomeAtivo": "COW MINA N4WS",
        "tag": "COW01",
        "denominacao": "COW MINA N4WS",
        "localInstalacao": "FECJ-APD-TEL-CKS-N4WS-COW01",
        "inMina": true,
        "nomeMina": "N4WS",
        "linhaId": "LT2010",
        "chaveFacaId": "SF-1120KN-1779",
        "trafoId": "TF-1120KN-689",
        "escavadeirasIds": ["0904", "0906", "0902", "0905", "0907"],
        "possuiGerador": true,
        "geradorAutomatizado": true,
        "tipoBackupEnergia": null,
        "coords": null,
        "keys": ["linha::LT2010", "chave::SF-1120KN-1779", "trafo::TF-1120KN-689"]
    },
    {
        "id": "ATV-007",
        "tipoAtivo": "Data Center",
        "nomeAtivo": "DC PRINCIPAL",
        "tag": "DC01",
        "denominacao": "DC PRINCIPAL",
        "localInstalacao": "FECJ-APD-TEL-CKS-DC01",
        "inMina": true,
        "nomeMina": "N4WS",
        "linhaId": "LT2010",
        "chaveFacaId": "SF-1120KN-1779",
        "trafoId": "TF-1120KN-689",
        "escavadeirasIds": null,
        "possuiGerador": true,
        "geradorAutomatizado": true,
        "tipoBackupEnergia": null,
        "coords": null,
        "keys": ["linha::LT2010", "chave::SF-1120KN-1779", "trafo::TF-1120KN-689"]
    },
    {
        "id": "ATV-008",
        "tipoAtivo": "Torre",
        "nomeAtivo": "TORRE N4WS LT2010",
        "tag": "TR01",
        "denominacao": "TORRE N4WS LT2010",
        "localInstalacao": "FECJ-APD-TEL-PST-CKS_PST001-TW001",
        "inMina": true,
        "nomeMina": "N4WS",
        "linhaId": "LT2010",
        "chaveFacaId": "SF-1120KN-1779",
        "trafoId": "TF-1120KN-689",
        "escavadeirasIds": ["0904", "0906", "0902"],
        "possuiGerador": false,
        "geradorAutomatizado": false,
        "tipoBackupEnergia": null,
        "coords": null,
        "keys": ["linha::LT2010", "chave::SF-1120KN-1779", "trafo::TF-1120KN-689"]
    },
    {
        "id": "ATV-009",
        "tipoAtivo": "Poste",
        "nomeAtivo": "POSTE LT2010",
        "tag": "PST02",
        "denominacao": "POSTE LT2010",
        "localInstalacao": "FECJ-APD-TEL-PST-CKS_PST002-TW001",
        "inMina": false,
        "nomeMina": "N5EN",
        "linhaId": "LT2010",
        "chaveFacaId": "SF-1120KN-0620",
        "trafoId": "TF-1120KN-622",
        "escavadeirasIds": ["2007", "2009", "1002"],
        "possuiGerador": true,
        "geradorAutomatizado": false,
        "tipoBackupEnergia": "Bateria",
        "coords": null,
        "keys": ["linha::LT2010", "chave::SF-1120KN-0620", "trafo::TF-1120KN-622"]
    },
    {
        "id": "ATV-010",
        "tipoAtivo": "Torre",
        "nomeAtivo": "TORRE LT2005",
        "tag": "TR02",
        "denominacao": "TORRE LT2005",
        "localInstalacao": "FECJ-APD-TEL-PST-CKS_PST003-TW001",
        "inMina": false,
        "nomeMina": "IG BAHIA",
        "linhaId": "LT2005",
        "chaveFacaId": "SF-1000-19",
        "trafoId": "TF-1000-13",
        "escavadeirasIds": null,
        "possuiGerador": false,
        "geradorAutomatizado": false,
        "tipoBackupEnergia": null,
        "coords": null,
        "keys": ["linha::LT2005", "chave::SF-1000-19", "trafo::TF-1000-13"]
    },
    {
        "id": "ATV-011",
        "tipoAtivo": "Torre",
        "nomeAtivo": "TORRE N4WSUL",
        "tag": null,
        "denominacao": "TORRE N4WSUL",
        "localInstalacao": "",
        "inMina": false,
        "nomeMina": "N4WS",
        "linhaId": "LT2010/581",
        "chaveFacaId": "SF-1120KN-0615",
        "trafoId": "TF-1120KN-615",
        "escavadeirasIds": ["0904", "090"],
        "possuiGerador": false,
        "geradorAutomatizado": false,
        "tipoBackupEnergia": null,
        "coords": null,
        "keys": ["linha::LT2010/581", "chave::SF-1120KN-0615", "trafo::TF-1120KN-615"]
    }
];

// ================== SESSÃO / ADMIN ==================
const ADMIN_PASSWORDS = ['admin#2026!', 'gestor#Telecom!'];
let ROLE = localStorage.getItem('role') || 'viewer';

function setRole(r) {
    ROLE = r;
    localStorage.setItem('role', r);
    refreshRoleUI();
}

function refreshRoleUI() {
    const badge = document.getElementById('role-badge');
    const btnAdmin = document.getElementById('btn-admin');
    const btnLogout = document.getElementById('btn-logout');
    const btnNovoH = document.getElementById('btn-novo-ativo-header');
    const adminEls = document.querySelectorAll('.admin-only');

    if (ROLE === 'admin') {
        badge.textContent = 'Perfil: admin';
        badge.className = 'px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary';
        btnAdmin.style.display = 'none';
        btnLogout.style.display = 'inline-flex';
        btnNovoH.style.display = 'inline-flex';
        adminEls.forEach(el => el.style.display = 'inline-flex');
    } else {
        badge.textContent = 'Perfil: visitante';
        badge.className = 'px-2 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400';
        btnAdmin.style.display = 'inline-flex';
        btnLogout.style.display = 'none';
        btnNovoH.style.display = 'none';
        adminEls.forEach(el => el.style.display = 'none');
    }
    
    // Re-renderizar a lista para atualizar os botões de admin nos cartões
    renderList(SEED);
}

// ================== TEMA ==================
function setTheme(theme) {
    const html = document.documentElement;
    if (theme === 'light') {
        html.classList.remove('dark');
    } else {
        html.classList.add('dark');
    }
    localStorage.setItem('theme', theme);
    document.getElementById('btn-theme').innerHTML = `<span class="hidden sm:inline">🌓</span><span class="text-xs sm:text-sm">${theme === 'light' ? 'Claro' : 'Escuro'}</span>`;
}

function initTheme() {
    const t = localStorage.getItem('theme') || 'dark';
    setTheme(t);
}

function applyColorVar(id, varName) {
    const v = document.getElementById(id).value;
    document.documentElement.style.setProperty('--' + varName, v);
    localStorage.setItem('var:' + varName, v);
}

function initColors() {
    ['ok', 'warn', 'danger', 'dim'].forEach(v => {
        const saved = localStorage.getItem('var:' + v);
        if (saved) {
            document.documentElement.style.setProperty('--' + v, saved);
        }
    });
    const getVar = (v) => getComputedStyle(document.documentElement).getPropertyValue('--' + v).trim() || '#' + v;
    document.getElementById('clr-ok').value = getVar('ok') === '#ok' ? '#16a34a' : getVar('ok');
    document.getElementById('clr-warn').value = getVar('warn') === '#warn' ? '#f59e0b' : getVar('warn');
    document.getElementById('clr-danger').value = getVar('danger') === '#danger' ? '#ef4444' : getVar('danger');
    document.getElementById('clr-dim').value = getVar('dim') === '#dim' ? '#64748b' : getVar('dim');
}

// ================== UTILITÁRIOS ==================
function uniq(arr) {
    return Array.from(new Set(arr.filter(v => v !== null && v !== undefined && v !== ''))).sort();
}

function toBool(v) {
    return String(v) === 'true';
}

function impactoUnificado(a) {
    if (a.possuiGerador) {
        if (a.geradorAutomatizado) return { label: 'Sem interrupção', level: 'ok' };
        return { label: 'Com interrupção (ação manual)', level: 'warn' };
    }
    if (a.tipoBackupEnergia === 'Bateria') return { label: 'Com interrupção (após bateria)', level: 'warn' };
    return { label: 'Interrupção imediata', level: 'danger' };
}

function buildCatalog(data) {
    return {
        minas: uniq(data.map(a => a.nomeMina)),
        tipos: uniq(data.map(a => normalizeTipo(a.tipoAtivo))),
        trafos: uniq(data.map(a => a.trafoId)),
        linhas: uniq(data.map(a => a.linhaId)),
        chaves: uniq(data.map(a => a.chaveFacaId)),
    };
}

function fillSelect(id, values, label = '') {
    const el = document.getElementById(id);
    if (!el) return;
    const base = el.options && el.options[0] ? el.options[0].text : (label || '');
    el.innerHTML = `<option value="">${base}</option>` + values.map(v => `<option value="${v}">${v}</option>`).join('');
}

function buildKeys(a) {
    const keys = [];
    if (a.linhaId) keys.push(`linha::${a.linhaId}`);
    if (a.chaveFacaId) keys.push(`chave::${a.chaveFacaId}`);
    if (a.trafoId) keys.push(`trafo::${a.trafoId}`);
    return keys;
}

function normalizeTipo(t) {
    if (!t) return '—';
    const s = String(t).toLowerCase();
    if (s.includes('datacenter') || s.includes('data center')) return 'Data Center';
    if (s.includes('shelter')) return 'Shelter';
    if (s.includes('cow')) return 'COW';
    if (s.includes('poste')) return 'Poste';
    if (s.includes('torre')) return 'Torre';
    return t;
}

function getTypePillClass(tipo) {
    const t = tipo.toLowerCase();
    if (t.includes('torre')) return 'type-pill-torre';
    if (t.includes('poste')) return 'type-pill-poste';
    if (t.includes('cow')) return 'type-pill-cow';
    if (t.includes('shelter')) return 'type-pill-shelter';
    if (t.includes('data')) return 'type-pill-datacenter';
    return 'type-pill-torre';
}

// ================== IMAGENS ==================
const IMG_MAP = {
    'Data Center': { local: 'data-center.png', key: 'img_dc' },
    'Shelter': { local: 'shelter.png', key: 'img_sh' },
    'COW': { local: 'cow.png', key: 'img_cow' },
    'Poste': { local: 'poste.png', key: 'img_poste' },
    'Torre': { local: 'torre.png', key: 'img_torre' }
};

function getImgSrc(tipo) {
    const cfg = IMG_MAP[tipo] || null;
    if (!cfg) return '';
    const b64 = localStorage.getItem(cfg.key + ':b64');
    return b64 ? b64 : cfg.local;
}

function renderImgConfig() {
    const box = document.getElementById('img-config');
    if (!box) return;

    box.innerHTML = Object.keys(IMG_MAP).map(tp => {
        const cfg = IMG_MAP[tp];
        const src = getImgSrc(tp);
        const usingB64 = !!localStorage.getItem(cfg.key + ':b64');
        return `
        <div class="bg-slate-50 dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
            <div class="flex flex-col sm:flex-row gap-4 items-start">
                <div class="thumb"><img id="prev-${cfg.key}" src="${src}" alt="${tp}"/></div>
                <div class="flex-1 space-y-2 w-full">
                    <div class="flex items-center gap-2">
                        <span class="text-sm text-slate-600 dark:text-slate-400">Tipo:</span>
                        <span class="type-pill ${getTypePillClass(tp)}">${tp}</span>
                    </div>
                    <div>
                        <label class="block text-xs text-slate-500 dark:text-slate-400 mb-1">Arquivo local</label>
                        <input id="local-${cfg.key}" placeholder="${cfg.local}" value="${cfg.local}" class="input-ui w-full text-sm" />
                    </div>
                    <div>
                        <label class="block text-xs text-slate-500 dark:text-slate-400 mb-1">Embutir (Base64)</label>
                        <input id="file-${cfg.key}" type="file" accept="image/*" class="text-sm" />
                    </div>
                    <div class="flex gap-2">
                        <button class="btn-ui text-xs" data-act="save-local" data-key="${cfg.key}">Usar local</button>
                        <button class="btn-ui text-xs" data-act="clear-b64" data-key="${cfg.key}">Remover embutido</button>
                        <span class="text-xs ${usingB64 ? 'text-primary' : 'text-slate-400'}">${usingB64 ? 'Base64' : 'Local'}</span>
                    </div>
                </div>
            </div>
        </div>`;
    }).join('');

    // Eventos
    box.querySelectorAll('input[type=file]').forEach(inp => {
        inp.addEventListener('change', (ev) => {
            const f = ev.target.files[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                const b64 = e.target.result;
                const key = ev.target.id.replace('file-', '');
                localStorage.setItem(key + ':b64', b64);
                document.getElementById('prev-' + key).src = b64;
            };
            reader.readAsDataURL(f);
        });
    });

    box.querySelectorAll('button[data-act=save-local]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const key = e.target.getAttribute('data-key');
            const val = document.getElementById('local-' + key).value.trim();
            Object.keys(IMG_MAP).forEach(tp => {
                if (IMG_MAP[tp].key === key) {
                    IMG_MAP[tp].local = val || IMG_MAP[tp].local;
                }
            });
            localStorage.removeItem(key + ':b64');
            document.getElementById('prev-' + key).src = val || document.getElementById('prev-' + key).src;
        });
    });

    box.querySelectorAll('button[data-act=clear-b64]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const key = e.target.getAttribute('data-key');
            localStorage.removeItem(key + ':b64');
            const imgEl = document.getElementById('prev-' + key);
            const tp = Object.keys(IMG_MAP).find(t => IMG_MAP[t].key === key);
            imgEl.src = IMG_MAP[tp].local;
        });
    });
}

// ================== RENDERIZAÇÃO ==================
function renderCard(a) {
    const imp = impactoUnificado(a);
    const card = document.createElement('div');
    card.className = 'bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow';

    const tipo = normalizeTipo(a.tipoAtivo);
    const src = getImgSrc(tipo);

    card.innerHTML = `
        <div class="flex items-start gap-3">
            <div class="thumb">${src ? `<img src="${src}" alt="${tipo}">` : '<span class="text-2xl">📡</span>'}</div>
            <div class="flex-1 min-w-0">
                <div class="flex justify-between items-start mb-2">
                    <strong class="text-sm text-slate-800 dark:text-slate-100 truncate">${a.nomeAtivo || a.denominacao || a.tag || a.id}</strong>
                    <span class="type-pill ${getTypePillClass(tipo)} flex-shrink-0">${tipo}</span>
                </div>
                <div class="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span>Mina: ${a.nomeMina || '—'}</span>
                    <span>Local: ${a.inMina ? 'Dentro' : 'Fora'}</span>
                    <span>Linha: ${a.linhaId || '—'}</span>
                    <span>Trafo: ${a.trafoId || '—'}</span>
                </div>
                <div class="text-xs text-slate-500 dark:text-slate-400 mb-2">
                    Escavadeiras: ${(a.escavadeirasIds && a.escavadeirasIds.length) ? a.escavadeirasIds.join(', ') : '—'}
                </div>
                <div class="status-${imp.level} text-xs font-medium">${imp.label}</div>
            </div>
        </div>
    `;

    if (ROLE === 'admin') {
        const adminBtns = document.createElement('div');
        adminBtns.className = 'mt-4 space-y-2';
        
        const btnEdit = document.createElement('button');
        btnEdit.textContent = 'Editar';
        btnEdit.className = 'btn-ui btn-primary text-xs w-full';
        btnEdit.addEventListener('click', () => openForm('edit', a.id));
        adminBtns.appendChild(btnEdit);

        const btnDelete = document.createElement('button');
        btnDelete.textContent = 'Excluir';
        btnDelete.className = 'btn-ui text-xs w-full';
        btnDelete.style.backgroundColor = '#ef4444';
        btnDelete.style.color = 'white';
        btnDelete.style.border = 'none';
        btnDelete.addEventListener('click', () => {
            if (confirm(`Tem certeza que deseja excluir o ativo "${a.nomeAtivo}"?`)) {
                const idx = SEED.findIndex(x => x.id === a.id);
                if (idx >= 0) {
                    SEED.splice(idx, 1);
                    renderList(SEED);
                    renderDiagram();
                }
            }
        });
        adminBtns.appendChild(btnDelete);
        card.appendChild(adminBtns);
    }

    return card;
}

function renderList(items) {
    const el = document.getElementById('list');
    if (!el) return;
    el.innerHTML = '';
    items.forEach(a => el.appendChild(renderCard(a)));
}

// ================== FILTROS ==================
function applyFilters() {
    const loc = document.getElementById('f-local').value;
    const mina = document.getElementById('f-mina').value;
    const tipo = document.getElementById('f-tipo').value;
    const trafo = document.getElementById('f-trafo').value;
    const linha = document.getElementById('f-linha').value;

    const out = SEED.filter(a => {
        if (loc === 'dentro' && !a.inMina) return false;
        if (loc === 'fora' && a.inMina) return false;
        if (mina && a.nomeMina !== mina) return false;
        if (tipo && normalizeTipo(a.tipoAtivo) !== tipo) return false;
        if (trafo && a.trafoId !== trafo) return false;
        if (linha && a.linhaId !== linha) return false;
        return true;
    });

    renderList(out);
}

// ================== SIMULAÇÃO ==================
let LAST_IMPACTED_IDS = new Set();

function renderChecklist(containerId, items, name) {
    const c = document.getElementById(containerId);
    if (!c) return;
    c.innerHTML = items.map(v => `<label><input type="checkbox" name="${name}" value="${v}"> ${v}</label>`).join('');
}

function setAll(name, checked) {
    document.querySelectorAll(`input[name="${name}"]`).forEach(cb => cb.checked = checked);
}

function getChecked(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(cb => cb.value);
}

function updateEnables() {
    document.getElementById('fs-trafos').disabled = !document.getElementById('t-enable').checked;
    document.getElementById('fs-chaves').disabled = !document.getElementById('c-enable').checked;
    document.getElementById('fs-linhas').disabled = !document.getElementById('l-enable').checked;
}

function renderTipoFilterPills(tipos) {
    const box = document.getElementById('sx-tipos');
    if (!box) return;
    box.innerHTML = tipos.map(tp => `<label class="type-pill cursor-pointer"><input type="checkbox" name="sx-tipo" value="${tp}" checked class="hidden"/> ${tp}</label>`).join('');
}

function getAuxFilters() {
    const loc = document.getElementById('sx-local').value;
    const tipos = Array.from(document.querySelectorAll('input[name="sx-tipo"]:checked')).map(e => e.value);
    return { loc, tipos };
}

function runSimulation() {
    const useT = document.getElementById('t-enable').checked;
    const useC = document.getElementById('c-enable').checked;
    const useL = document.getElementById('l-enable').checked;

    const tSel = useT ? getChecked('s-trafo') : [];
    const cSel = useC ? getChecked('s-chave') : [];
    const lSel = useL ? getChecked('s-linha') : [];

    const aux = getAuxFilters();
    const base = SEED.filter(a => {
        if (aux.loc === 'dentro' && !a.inMina) return false;
        if (aux.loc === 'fora' && a.inMina) return false;
        if (aux.tipos.length && !aux.tipos.includes(normalizeTipo(a.tipoAtivo))) return false;
        return true;
    });

    const kT = tSel.map(v => `trafo::${v}`);
    const kC = cSel.map(v => `chave::${v}`);
    const kL = lSel.map(v => `linha::${v}`);

    const impactedT = (kT.length ? base.filter(a => (a.keys || buildKeys(a)).some(k => kT.includes(k))) : []);
    const impactedC = (kC.length ? base.filter(a => (a.keys || buildKeys(a)).some(k => kC.includes(k))) : []);
    const impactedL = (kL.length ? base.filter(a => (a.keys || buildKeys(a)).some(k => kL.includes(k))) : []);

    const boxT = document.getElementById('s-result-t');
    const boxC = document.getElementById('s-result-c');
    const boxL = document.getElementById('s-result-l');

    boxT.innerHTML = boxC.innerHTML = boxL.innerHTML = '';
    impactedT.forEach(a => boxT.appendChild(renderCard(a)));
    impactedC.forEach(a => boxC.appendChild(renderCard(a)));
    impactedL.forEach(a => boxL.appendChild(renderCard(a)));

    document.getElementById('cnt-trafos').textContent = impactedT.length;
    document.getElementById('cnt-chaves').textContent = impactedC.length;
    document.getElementById('cnt-linhas').textContent = impactedL.length;

    document.getElementById('cnt-trafos-sum').textContent = impactedT.length;
    document.getElementById('cnt-chaves-sum').textContent = impactedC.length;
    document.getElementById('cnt-linhas-sum').textContent = impactedL.length;

    document.getElementById('grp-trafos').style.display = impactedT.length ? 'block' : 'none';
    document.getElementById('grp-chaves').style.display = impactedC.length ? 'block' : 'none';
    document.getElementById('grp-linhas').style.display = impactedL.length ? 'block' : 'none';

    const uniqIds = new Set([...impactedT, ...impactedC, ...impactedL].map(a => a.id));
    const sum = document.getElementById('s-summary');
    sum.style.display = (impactedT.length || impactedC.length || impactedL.length) ? 'block' : 'none';
    document.getElementById('cnt-unique').textContent = uniqIds.size;

    LAST_IMPACTED_IDS = uniqIds;
    renderDiagram();
}

function clearSimulation() {
    setAll('s-trafo', false);
    setAll('s-chave', false);
    setAll('s-linha', false);

    document.getElementById('s-result-t').innerHTML = '';
    document.getElementById('s-result-c').innerHTML = '';
    document.getElementById('s-result-l').innerHTML = '';

    document.getElementById('cnt-trafos').textContent = '0';
    document.getElementById('cnt-chaves').textContent = '0';
    document.getElementById('cnt-linhas').textContent = '0';

    document.getElementById('grp-trafos').style.display = 'none';
    document.getElementById('grp-chaves').style.display = 'none';
    document.getElementById('grp-linhas').style.display = 'none';

    document.getElementById('s-summary').style.display = 'none';
    LAST_IMPACTED_IDS = new Set();
    renderDiagram();
}

// ================== DIAGRAMA ==================
function renderDiagram() {
    const svg = document.getElementById('diag');
    if (!svg) return;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const w = 1200, h = 560, pad = 24, cols = 8, cellW = (w - pad * 2) / cols, cellH = 90;

    function text(x, y, txt, cls) {
        const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        t.setAttribute('x', x);
        t.setAttribute('y', y);
        t.setAttribute('fill', document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#1e293b');
        t.setAttribute('font-size', '12');
        t.setAttribute('class', cls || '');
        t.textContent = txt;
        return t;
    }

    function circle(cx, cy, r, fill, stroke, opacity) {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', cx);
        c.setAttribute('cy', cy);
        c.setAttribute('r', r);
        c.setAttribute('fill', fill);
        c.setAttribute('stroke', stroke || '#3a506b');
        c.setAttribute('opacity', opacity == null ? 1 : opacity);
        return c;
    }

    function rect(x, y, w, h, fill) {
        const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        r.setAttribute('x', x);
        r.setAttribute('y', y);
        r.setAttribute('width', w);
        r.setAttribute('height', h);
        r.setAttribute('fill', fill);
        r.setAttribute('rx', 8);
        r.setAttribute('ry', 8);
        r.setAttribute('stroke', document.documentElement.classList.contains('dark') ? '#334155' : '#e2e8f0');
        return r;
    }

    const byLinha = {};
    SEED.forEach(a => {
        const k = a.linhaId || 'Sem Linha';
        (byLinha[k] ||= []).push(a);
    });

    const linhas = Object.keys(byLinha).sort();
    let row = 0;

    linhas.forEach(lid => {
        const y0 = pad + row * cellH;
        const groupH = Math.ceil(byLinha[lid].length / cols) * cellH - (cellH - 60);
        svg.appendChild(rect(pad, y0, w - 2 * pad, Math.max(70, groupH), 'transparent'));
        svg.appendChild(text(pad + 10, y0 + 18, `Linha: ${lid}`, ''));

        const assets = byLinha[lid];
        assets.forEach((a, i) => {
            const r = 14;
            const gx = i % cols;
            const gy = Math.floor(i / cols);
            const cx = pad + 40 + gx * cellW;
            const cy = y0 + 40 + gy * cellH;

            const imp = impactoUnificado(a);
            const isHit = LAST_IMPACTED_IDS.has(a.id);

            let color = document.documentElement.classList.contains('dark') ? '#64748b' : '#94a3b8';
            if (isHit) {
                color = imp.level === 'ok' ? '#16a34a' : (imp.level === 'warn' ? '#f59e0b' : '#ef4444');
            }

            const op = isHit ? 1 : 0.4;
            svg.appendChild(circle(cx, cy, r, color, document.documentElement.classList.contains('dark') ? '#475569' : '#cbd5e1', op));
            svg.appendChild(text(cx + 22, cy + 4, (a.nomeAtivo || a.denominacao || a.id), ''));
        });

        row += Math.ceil((assets.length || 1) / cols);
    });
}

// ================== PESQUISA AVANÇADA ==================
function runAdvancedQuery() {
    const lid = document.getElementById('q-linha').value;
    const tid = document.getElementById('q-trafo').value;
    const cid = document.getElementById('q-chave').value;
    const firstOnly = document.getElementById('q-first-only').checked;

    let out = SEED.filter(a => {
        if (lid && a.linhaId !== lid) return false;
        if (tid && a.trafoId !== tid) return false;
        if (cid && a.chaveFacaId !== cid) return false;
        return true;
    });

    if (firstOnly && out.length > 1) out = [out[0]];

    const box = document.getElementById('q-result');
    box.innerHTML = out.length ? '' : '<p class="text-sm text-slate-500 dark:text-slate-400">Nenhum ativo encontrado.</p>';
    out.forEach(a => box.appendChild(renderCard(a)));
}

// ================== FORMULÁRIO ==================
let EDITING_ID = null;

function openForm(mode = 'new', id = null) {
    if (ROLE !== 'admin') return alert('Apenas admin pode criar/editar ativos.');

    const modal = document.getElementById('modal');
    const form = document.getElementById('form-ativo');
    const title = document.getElementById('form-title');

    form.reset();
    EDITING_ID = null;

    if (mode === 'edit' && id) {
        const a = SEED.find(x => x.id === id);
        if (!a) return;
        title.textContent = `Editar Ativo (${id})`;
        EDITING_ID = id;
        form.elements['id'].value = a.id;
        form.elements['tipoAtivo'].value = a.tipoAtivo || '';
        form.elements['nomeAtivo'].value = a.nomeAtivo || '';
        form.elements['tag'].value = a.tag || '';
        form.elements['denominacao'].value = a.denominacao || '';
        form.elements['localInstalacao'].value = a.localInstalacao || '';
        form.elements['inMina'].value = String(!!a.inMina);
        form.elements['nomeMina'].value = a.nomeMina || '';
        form.elements['linhaId'].value = a.linhaId || '';
        form.elements['chaveFacaId'].value = a.chaveFacaId || '';
        form.elements['trafoId'].value = a.trafoId || '';
        form.elements['escavadeirasIds'].value = (a.escavadeirasIds || []).join(', ');
        form.elements['possuiGerador'].value = String(!!a.possuiGerador);
        form.elements['geradorAutomatizado'].value = String(!!a.geradorAutomatizado);
        form.elements['tipoBackupEnergia'].value = a.tipoBackupEnergia || '';
    } else {
        title.textContent = 'Novo Ativo';
    }

    modal.classList.remove('hidden');
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
}

function closeForm() {
    const modal = document.getElementById('modal');
    modal.classList.add('hidden');
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
}

function saveForm(ev) {
    ev.preventDefault();
    const form = ev.target;
    const toArr = (s) => (s || '').split(',').map(x => x.trim()).filter(Boolean);

    const data = {
        id: form.elements['id'].value.trim() || `ATV-${String(SEED.length + 1).padStart(3, '0')}`,
        tipoAtivo: form.elements['tipoAtivo'].value.trim() || null,
        nomeAtivo: form.elements['nomeAtivo'].value.trim() || null,
        tag: form.elements['tag'].value.trim() || null,
        denominacao: form.elements['denominacao'].value.trim() || null,
        localInstalacao: form.elements['localInstalacao'].value.trim() || null,
        inMina: toBool(form.elements['inMina'].value),
        nomeMina: form.elements['nomeMina'].value.trim() || null,
        linhaId: form.elements['linhaId'].value.trim() || null,
        chaveFacaId: form.elements['chaveFacaId'].value.trim() || null,
        trafoId: form.elements['trafoId'].value.trim() || null,
        escavadeirasIds: toArr(form.elements['escavadeirasIds'].value),
        possuiGerador: toBool(form.elements['possuiGerador'].value),
        geradorAutomatizado: toBool(form.elements['geradorAutomatizado'].value),
        tipoBackupEnergia: form.elements['tipoBackupEnergia'].value.trim() || null,
        coords: null,
    };

    data.keys = buildKeys(data);

    if (EDITING_ID) {
        const idx = SEED.findIndex(x => x.id === EDITING_ID);
        if (idx >= 0) { SEED[idx] = Object.assign({}, SEED[idx], data); }
    } else {
        SEED.push(data);
    }

    const catalog = buildCatalog(SEED);
    fillSelect('f-mina', catalog.minas, 'Mina');
    fillSelect('f-tipo', catalog.tipos, 'Tipo');
    fillSelect('f-trafo', catalog.trafos, 'Trafo');
    fillSelect('f-linha', catalog.linhas, 'Linha');
    fillSelect('q-linha', catalog.linhas, 'Linha');
    fillSelect('q-trafo', catalog.trafos, 'Trafo');
    fillSelect('q-chave', catalog.chaves, 'Chave');

    renderChecklist('s-trafos', catalog.trafos, 's-trafo');
    renderChecklist('s-chaves', catalog.chaves, 's-chave');
    renderChecklist('s-linhas', catalog.linhas, 's-linha');
    renderTipoFilterPills(catalog.tipos);
    renderList(SEED);
    renderDiagram();
    closeForm();
}

// ================== EXPORTAR / IMPORTAR ==================
function exportJSON() {
    const data = JSON.stringify(SEED, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const ts = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const fname = `ativos-export-${ts.getFullYear()}${pad(ts.getMonth() + 1)}${pad(ts.getDate())}-${pad(ts.getHours())}${pad(ts.getMinutes())}.json`;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

async function importJSON(file) {
    const text = await file.text();
    try {
        const arr = JSON.parse(text);
        if (!Array.isArray(arr)) throw new Error('JSON não é uma lista.');
        arr.forEach(o => { if (!o.id) throw new Error('Item sem id'); });

        SEED.length = 0;
        arr.forEach(o => { if (!o.keys) o.keys = buildKeys(o); SEED.push(o); });

        const catalog = buildCatalog(SEED);
        fillSelect('f-mina', catalog.minas, 'Mina');
        fillSelect('f-tipo', catalog.tipos, 'Tipo');
        fillSelect('f-trafo', catalog.trafos, 'Trafo');
        fillSelect('f-linha', catalog.linhas, 'Linha');
        fillSelect('q-linha', catalog.linhas, 'Linha');
        fillSelect('q-trafo', catalog.trafos, 'Trafo');
        fillSelect('q-chave', catalog.chaves, 'Chave');

        renderChecklist('s-trafos', catalog.trafos, 's-trafo');
        renderChecklist('s-chaves', catalog.chaves, 's-chave');
        renderChecklist('s-linhas', catalog.linhas, 's-linha');
        renderTipoFilterPills(catalog.tipos);
        renderList(SEED);
        renderDiagram();
        clearSimulation();

        alert('Importação concluída!');
    } catch (e) {
        alert('Falha ao importar: ' + e.message);
    }
}

// ================== TABS ==================
function activateTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.tab === tab);
    });
    document.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.toggle('hidden', p.id !== `tab-${tab}`);
    });
}

// ================== INICIALIZAÇÃO ==================
document.addEventListener('DOMContentLoaded', () => {
    const catalog = buildCatalog(SEED);

    // Preenche selects
    fillSelect('f-mina', catalog.minas, 'Mina');
    fillSelect('f-tipo', catalog.tipos, 'Tipo');
    fillSelect('f-trafo', catalog.trafos, 'Trafo');
    fillSelect('f-linha', catalog.linhas, 'Linha');
    fillSelect('q-linha', catalog.linhas, 'Linha');
    fillSelect('q-trafo', catalog.trafos, 'Trafo');
    fillSelect('q-chave', catalog.chaves, 'Chave');

    // Simulação
    renderChecklist('s-trafos', catalog.trafos, 's-trafo');
    renderChecklist('s-chaves', catalog.chaves, 's-chave');
    renderChecklist('s-linhas', catalog.linhas, 's-linha');
    renderTipoFilterPills(catalog.tipos);
    updateEnables();

    // Renders iniciais
    SEED.forEach(a => { if (!a.keys) a.keys = buildKeys(a); });
    renderList(SEED);
    renderDiagram();
    refreshRoleUI();
    initTheme();
    initColors();

    // Eventos Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => activateTab(btn.dataset.tab));
    });

    // Filtros
    document.getElementById('f-aplicar').addEventListener('click', applyFilters);
    document.getElementById('f-limpar').addEventListener('click', () => {
        ['f-local', 'f-mina', 'f-tipo', 'f-trafo', 'f-linha'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        renderList(SEED);
    });

    // Simulação
    document.getElementById('t-enable').addEventListener('change', updateEnables);
    document.getElementById('c-enable').addEventListener('change', updateEnables);
    document.getElementById('l-enable').addEventListener('change', updateEnables);

    document.getElementById('t-all').addEventListener('click', (e) => { e.preventDefault(); setAll('s-trafo', true); });
    document.getElementById('t-none').addEventListener('click', (e) => { e.preventDefault(); setAll('s-trafo', false); });
    document.getElementById('c-all').addEventListener('click', (e) => { e.preventDefault(); setAll('s-chave', true); });
    document.getElementById('c-none').addEventListener('click', (e) => { e.preventDefault(); setAll('s-chave', false); });
    document.getElementById('l-all').addEventListener('click', (e) => { e.preventDefault(); setAll('s-linha', true); });
    document.getElementById('l-none').addEventListener('click', (e) => { e.preventDefault(); setAll('s-linha', false); });

    document.getElementById('sx-all').addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('input[name="sx-tipo"]').forEach(cb => cb.checked = true);
    });
    document.getElementById('sx-none').addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('input[name="sx-tipo"]').forEach(cb => cb.checked = false);
    });

    document.getElementById('s-run').addEventListener('click', runSimulation);
    document.getElementById('s-clear').addEventListener('click', (e) => { e.preventDefault(); clearSimulation(); });

    // Pesquisa Avançada
    document.getElementById('q-run').addEventListener('click', runAdvancedQuery);
    document.getElementById('q-clear').addEventListener('click', () => {
        ['q-linha', 'q-trafo', 'q-chave'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        document.getElementById('q-first-only').checked = true;
        document.getElementById('q-result').innerHTML = '';
    });

    // Admin
    document.getElementById('btn-admin').addEventListener('click', () => {
        const p = prompt('Senha admin:');
        if (p && ADMIN_PASSWORDS.includes(p)) {
            setRole('admin');
            alert('Login efetuado com sucesso!');
        } else {
            alert('Senha inválida.');
        }
    });
    document.getElementById('btn-logout').addEventListener('click', () => setRole('viewer'));
    document.getElementById('btn-novo-ativo-header').addEventListener('click', () => openForm('new'));

    // Modal Form
    const form = document.getElementById('form-ativo');
    form.addEventListener('submit', saveForm);
    document.getElementById('form-close').addEventListener('click', closeForm);
    document.getElementById('form-cancel').addEventListener('click', () => {
        if (confirm('Tem certeza que deseja cancelar? As alterações não salvas serão perdidas.')) {
            closeForm();
        }
    });

    // Settings Modal
    document.getElementById('btn-settings').addEventListener('click', () => {
        renderImgConfig();
        initColors();
        document.getElementById('modal-settings').classList.remove('hidden');
    });
    document.getElementById('settings-close').addEventListener('click', () => {
        document.getElementById('modal-settings').classList.add('hidden');
    });

    // Theme
    document.getElementById('btn-theme').addEventListener('click', () => {
        const isLight = !document.documentElement.classList.contains('dark');
        setTheme(isLight ? 'dark' : 'light');
    });

    // Colors
    document.getElementById('clr-ok').addEventListener('input', () => applyColorVar('clr-ok', 'ok'));
    document.getElementById('clr-warn').addEventListener('input', () => applyColorVar('clr-warn', 'warn'));
    document.getElementById('clr-danger').addEventListener('input', () => applyColorVar('clr-danger', 'danger'));
    document.getElementById('clr-dim').addEventListener('input', () => applyColorVar('clr-dim', 'dim'));
    document.getElementById('btn-reset-colors').addEventListener('click', () => {
        ['ok', 'warn', 'danger', 'dim'].forEach(v => localStorage.removeItem('var:' + v));
        location.reload();
    });

    // Export/Import
    document.getElementById('btn-export').addEventListener('click', exportJSON);
    document.getElementById('file-import').addEventListener('change', (e) => {
        const f = e.target.files[0];
        if (f) importJSON(f);
        e.target.value = '';
    });

    // Fechar modais ao clicar fora
    ['modal', 'modal-settings'].forEach(id => {
        document.getElementById(id).addEventListener('click', (e) => {
            if (e.target.id === id) {
                e.target.classList.add('hidden');
            }
        });
    });
});
