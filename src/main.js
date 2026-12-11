import './style.css';

const icon = (name) => {
  const icons = {
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    map:'<path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z"/><path d="M9 3v15M15 6v15"/>',
    chart:'<path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-8"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    layers:'<path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    arrow:'<path d="m9 18 6-6-6-6"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    chevron:'<path d="m9 18 6-6-6-6"/>',
    download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    filter:'<path d="M4 5h16M7 12h10M10 19h4"/>',
    more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
};

document.querySelector('#app').innerHTML = `
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-mark"><span></span><span></span><span></span></div>
      <div class="brand-name"><strong>EVU</strong><small>Transformation</small></div>
    </div>
    <nav class="nav">
      <button class="nav-item active" data-page="Übersicht">${icon('grid')}<span>Übersicht</span></button>
      <button class="nav-item" data-page="Roadmap">${icon('map')}<span>Roadmap</span></button>
      <button class="nav-item" data-page="Portfolio">${icon('chart')}<span>Portfolio</span></button>
      <button class="nav-item" data-page="Initiativen">${icon('target')}<span>Initiativen</span><b>8</b></button>
      <button class="nav-item" data-page="Abhängigkeiten">${icon('layers')}<span>Abhängigkeiten</span></button>
      <div class="nav-divider"></div>
      <button class="nav-item" data-page="Stakeholder">${icon('users')}<span>Stakeholder</span></button>
      <button class="nav-item" data-page="Berichte">${icon('file')}<span>Berichte</span></button>
    </nav>
    <div class="sidebar-bottom">
      <div class="scenario-state"><i></i><div><b>Szenario aktiv</b><span>Base Case 2026</span></div></div>
      <button class="profile">
        <div class="avatar">SK</div>
        <div><b>Sarah Klein</b><span>Transformation Lead</span></div>
        ${icon('chevron')}
      </button>
    </div>
  </aside>

  <main class="main">
    <header class="topbar">
      <div class="breadcrumbs"><span>Portfolios</span><b>›</b><strong>Netztransformation 2026</strong></div>
      <div class="top-actions">
        <button class="icon-btn" id="searchBtn" aria-label="Suche">${icon('search')}</button>
        <button class="icon-btn notification" aria-label="Benachrichtigungen">${icon('bell')}<i></i></button>
        <button class="demo-badge"><span></span> Demo-Daten</button>
      </div>
    </header>

    <section class="content">
      <div class="page-heading">
        <div>
          <p class="eyebrow">STEUERUNGSVEREINBARUNG Q2 2026</p>
          <h1 id="pageTitle">Transformation Überblick</h1>
        </div>
        <div class="heading-actions">
          <button class="secondary-btn" id="exportBtn">${icon('download')} Bericht exportieren</button>
          <button class="primary-btn" id="initiativeBtn">${icon('plus')} Initiative hinzufügen</button>
        </div>
      </div>

      <div class="kpi-grid">
        <article class="kpi-card">
          <div class="kpi-top"><span>Gesamtfortschritt</span><b class="trend up">+4,2%</b></div>
          <div class="kpi-value">68<span>%</span></div>
          <div class="progress"><i style="width:68%"></i></div>
          <div class="kpi-foot"><span>Ziel 2026</span><b>75%</b></div>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span>Aktive Initiativen</span><button>${icon('more')}</button></div>
          <div class="kpi-value">8</div>
          <div class="mini-status"><span><i class="green"></i>5 im Plan</span><span><i class="orange"></i>2 kritisch</span></div>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span>Investitionsvolumen</span><b class="trend">2026</b></div>
          <div class="kpi-value">42,8<span>Mio. €</span></div>
          <div class="budget-row"><span>Freigegeben</span><b>38,2 Mio. €</b></div>
        </article>
        <article class="kpi-card health-card">
          <div class="kpi-top"><span>Portfolio Health</span><b class="health-pill">Stabil</b></div>
          <div class="health-value"><div class="health-ring"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="32"/><circle cx="40" cy="40" r="32"/></svg><strong>82</strong></div><div><b>von 100</b><span>+6 Punkte<br/>zum Vormonat</span></div></div>
        </article>
      </div>

      <div class="dashboard-grid">
        <article class="panel chart-panel">
          <div class="panel-head">
            <div><p>Transformation Roadmap</p><h2>Fortschritt nach Workstreams</h2></div>
            <div class="chart-controls"><button class="control-btn">Alle Bereiche ${icon('chevron')}</button><button class="control-btn">Q1–Q4 ${icon('chevron')}</button></div>
          </div>
          <div class="legend"><span><i class="legend-solid"></i>Ist</span><span><i class="legend-dashed"></i>Zielpfad</span></div>
          <div class="chart">
            <div class="ylabels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div>
            <div class="chart-area">
              <div class="grid-lines"><i></i><i></i><i></i><i></i><i></i></div>
              <svg class="line-chart" viewBox="0 0 700 220" preserveAspectRatio="none">
                <defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22b18a" stop-opacity=".20"/><stop offset="1" stop-color="#22b18a" stop-opacity=".01"/></linearGradient></defs>
                <path class="area" d="M0 174 C70 164,90 148,140 145 C210 140,230 118,280 118 C350 118,370 95,420 92 C490 88,520 66,560 62 C620 58,650 38,700 30 L700 220 L0 220 Z"/>
                <path class="actual" d="M0 174 C70 164,90 148,140 145 C210 140,230 118,280 118 C350 118,370 95,420 92 C490 88,520 66,560 62 C620 58,650 38,700 30"/>
                <path class="target" d="M0 160 C80 148,100 132,140 125 C210 112,230 98,280 90 C350 78,390 68,420 60 C500 43,525 32,560 24 C620 12,655 8,700 4"/>
                <g class="points"><circle cx="0" cy="174" r="4"/><circle cx="140" cy="145" r="4"/><circle cx="280" cy="118" r="4"/><circle cx="420" cy="92" r="4"/><circle cx="560" cy="62" r="4"/><circle cx="700" cy="30" r="5"/></g>
              </svg>
              <div class="tooltip"><span>Q3 2026</span><strong>68% Fortschritt</strong><small>+6% vs. Plan</small></div>
              <div class="xlabels"><span>Jan</span><span>Feb</span><span>Mär</span><span>Apr</span><span>Mai</span><span>Jun</span></div>
            </div>
          </div>
        </article>

        <article class="panel focus-panel">
          <div class="panel-head"><div><p>Fokusbereich</p><h2>Strategische Prioritäten</h2></div><button class="text-btn">Alle ansehen ${icon('arrow')}</button></div>
          <div class="priority-list">
            <button class="priority-item" data-title="Smart Meter Rollout">
              <div class="priority-icon meter">${icon('bolt')}</div>
              <div class="priority-info"><div><strong>Smart Meter Rollout</strong><span class="status amber">Kritisch</span></div><p>11.200 von 18.000 Zählern</p><div class="progress slim"><i style="width:62%"></i></div></div>
              <b>62%</b>
            </button>
            <button class="priority-item" data-title="SAP S/4HANA Migration">
              <div class="priority-icon sap">${icon('layers')}</div>
              <div class="priority-info"><div><strong>SAP S/4HANA Migration</strong><span class="status green">Im Plan</span></div><p>Design & Blueprint abgeschlossen</p><div class="progress slim bluebar"><i style="width:74%"></i></div></div>
              <b>74%</b>
            </button>
            <button class="priority-item" data-title="Netzdigitalisierung">
              <div class="priority-icon net">${icon('map')}</div>
              <div class="priority-info"><div><strong>Netzdigitalisierung</strong><span class="status green">Im Plan</span></div><p>4 von 6 Pilotregionen aktiv</p><div class="progress slim"><i style="width:67%"></i></div></div>
              <b>67%</b>
            </button>
          </div>
        </article>
      </div>

      <div class="bottom-grid">
        <article class="panel initiative-panel">
          <div class="panel-head"><div><p>Aktionsplan</p><h2>Wesentliche Initiativen</h2></div><button class="text-btn" id="viewAll">Alle Initiativen ${icon('arrow')}</button></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Initiative</th><th>Owner</th><th>Fortschritt</th><th>Status</th><th></th></tr></thead>
              <tbody>
                <tr><td><div class="initiative-name"><i class="dot teal"></i><div><b>Metering Transformation</b><span>Digitalisierung</span></div></div></td><td><div class="owner"><div class="mini-avatar blue">MK</div>M. König</div></td><td><div class="table-progress"><div class="progress slim"><i style="width:82%"></i></div><b>82%</b></div></td><td><span class="status green">Im Plan</span></td><td><button class="row-menu">${icon('more')}</button></td></tr>
                <tr><td><div class="initiative-name"><i class="dot orange"></i><div><b>Regulatorische Compliance</b><span>Recht & Regulierung</span></div></div></td><td><div class="owner"><div class="mini-avatar rose">AW</div>A. Weber</div></td><td><div class="table-progress"><div class="progress slim amberbar"><i style="width:54%"></i></div><b>54%</b></div></td><td><span class="status amber">Kritisch</span></td><td><button class="row-menu">${icon('more')}</button></td></tr>
                <tr><td><div class="initiative-name"><i class="dot purple"></i><div><b>IT-Modernisierung</b><span>Technologie</span></div></div></td><td><div class="owner"><div class="mini-avatar violet">JL</div>J. Lange</div></td><td><div class="table-progress"><div class="progress slim bluebar"><i style="width:71%"></i></div><b>71%</b></div></td><td><span class="status green">Im Plan</span></td><td><button class="row-menu">${icon('more')}</button></td></tr>
              </tbody>
            </table>
          </div>
        </article>
        <article class="panel alert-panel">
          <div class="panel-head"><div><p>Entscheidungen</p><h2>Handlungsbedarf</h2></div><span class="count">3</span></div>
          <div class="alert-list">
            <button class="alert-item"><div class="alert-icon red">!</div><div><b>Budgetfreigabe ausstehend</b><p>Smart Meter & Netzsensorik</p></div><strong>€ 2,4 Mio.</strong></button>
            <button class="alert-item"><div class="alert-icon amber">3</div><div><b>Ressourcenengpass</b><p>IT-Architektur & Security</p></div><span class="due">Diese Woche</span></button>
            <button class="alert-item"><div class="alert-icon blue">i</div><div><b>Entscheidung benötigt</b><p>Cloud-Hostingstrategie</p></div><span class="due">18. Jun.</span></button>
          </div>
        </article>
      </div>
    </section>
  </main>

  <div class="toast" id="toast"><span>✓</span><div><b>Aktion ausgeführt</b><small id="toastText">Änderung wurde gespeichert.</small></div></div>
  <div class="modal-backdrop" id="modal">
    <div class="modal">
      <div class="modal-head"><div><p>Neue Initiative</p><h2>Initiative hinzufügen</h2></div><button id="closeModal">×</button></div>
      <label>Bezeichnung<input id="initiativeName" value="Neue Transformationsinitiative"/></label>
      <label>Workstream<select><option>Netzdigitalisierung</option><option>IT-Modernisierung</option><option>Organisation & Skills</option></select></label>
      <label>Zielfortschritt<input id="initiativeGoal" type="range" min="10" max="100" value="60"/><span id="rangeValue">60%</span></label>
      <div class="modal-actions"><button class="secondary-btn" id="cancelModal">Abbrechen</button><button class="primary-btn" id="saveInitiative">Initiative erstellen</button></div>
    </div>
  </div>
`;

const toast = (text) => {
  document.querySelector('#toastText').textContent = text;
  const el = document.querySelector('#toast');
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
};

document.querySelectorAll('.nav-item').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const page = btn.dataset.page;
  document.querySelector('#pageTitle').textContent = page === 'Übersicht' ? 'Transformation Überblick' : page;
  toast(`${page} geöffnet`);
}));

const modal = document.querySelector('#modal');
document.querySelector('#initiativeBtn').addEventListener('click', () => modal.classList.add('show'));
document.querySelector('#closeModal').addEventListener('click', () => modal.classList.remove('show'));
document.querySelector('#cancelModal').addEventListener('click', () => modal.classList.remove('show'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('show'); });
document.querySelector('#initiativeGoal').addEventListener('input', e => document.querySelector('#rangeValue').textContent = e.target.value + '%');
document.querySelector('#saveInitiative').addEventListener('click', () => {
  modal.classList.remove('show');
  toast('Neue Initiative wurde erstellt.');
});
document.querySelector('#exportBtn').addEventListener('click', () => toast('Bericht wird als PDF vorbereitet.'));
document.querySelector('#searchBtn').addEventListener('click', () => toast('Suche geöffnet.'));
document.querySelector('#viewAll').addEventListener('click', () => toast('Alle Initiativen werden angezeigt.'));
document.querySelectorAll('.priority-item').forEach(item => item.addEventListener('click', () => toast(`${item.dataset.title} ausgewählt.`)));
