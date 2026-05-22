import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════
// DEMO DATA
// ═══════════════════════════════════════════════════════
const DEMO_DATA = {
  movimientos: [
    { fecha:'2026-05-22', tipo:'ingreso', categoria:'Consulta médica', descripcion:'Consulta general Rocky', sede:'A', valor:85000, responsable:'Dr. Juan Martínez' },
    { fecha:'2026-05-22', tipo:'ingreso', categoria:'Peluquería', descripcion:'Baño y corte Coco', sede:'B', valor:65000, responsable:'Ana Gómez' },
    { fecha:'2026-05-22', tipo:'ingreso', categoria:'Cirugía', descripcion:'Esterilización Lola', sede:'A', valor:280000, responsable:'Dr. Juan Martínez' },
    { fecha:'2026-05-22', tipo:'ingreso', categoria:'Vacunación', descripcion:'Vacuna triple Tina', sede:'B', valor:55000, responsable:'Dra. Camila Torres' },
    { fecha:'2026-05-22', tipo:'egreso', categoria:'Insumos', descripcion:'Medicamentos y vacunas', sede:'B', valor:120000, responsable:'Dra. Torres' },
    { fecha:'2026-05-22', tipo:'egreso', categoria:'Proveedor', descripcion:'Pago Proveedor MedVet', sede:'A', valor:340000, responsable:'Administración' },
    { fecha:'2026-05-21', tipo:'ingreso', categoria:'Hospitalización', descripcion:'Hospitalización 2 días Max', sede:'A', valor:320000, responsable:'Dr. Juan Martínez' },
    { fecha:'2026-05-21', tipo:'ingreso', categoria:'Laboratorio', descripcion:'Exámenes de sangre Kira', sede:'A', valor:95000, responsable:'Dr. Juan Martínez' },
    { fecha:'2026-05-21', tipo:'ingreso', categoria:'Consulta médica', descripcion:'Consulta general Bruno', sede:'B', valor:85000, responsable:'Dra. Camila Torres' },
    { fecha:'2026-05-21', tipo:'egreso', categoria:'Nómina', descripcion:'Anticipo nómina quincenal', sede:'A', valor:800000, responsable:'Administración' },
    { fecha:'2026-05-21', tipo:'egreso', categoria:'Servicios', descripcion:'Pago factura energía', sede:'B', valor:180000, responsable:'Administración' },
    { fecha:'2026-05-20', tipo:'ingreso', categoria:'Peluquería', descripcion:'Paquete completo Luna', sede:'A', valor:95000, responsable:'Luis Mora' },
    { fecha:'2026-05-20', tipo:'ingreso', categoria:'Cirugía', descripcion:'Cirugía ortopédica Toby', sede:'A', valor:640000, responsable:'Dr. Juan Martínez' },
    { fecha:'2026-05-20', tipo:'egreso', categoria:'Arriendo', descripcion:'Arriendo local Centro', sede:'A', valor:1800000, responsable:'Administración' },
    { fecha:'2026-05-19', tipo:'ingreso', categoria:'Vacunación', descripcion:'Vacunas múltiples', sede:'B', valor:165000, responsable:'Dra. Camila Torres' },
    { fecha:'2026-05-19', tipo:'ingreso', categoria:'Producto', descripcion:'Medicamentos recetados', sede:'A', valor:78000, responsable:'Ana Gómez' },
    { fecha:'2026-05-19', tipo:'egreso', categoria:'Insumos', descripcion:'Insumos quirúrgicos', sede:'A', valor:420000, responsable:'Dr. Juan Martínez' },
    { fecha:'2026-05-18', tipo:'ingreso', categoria:'Consulta médica', descripcion:'Consultas del día', sede:'A', valor:255000, responsable:'Dr. Juan Martínez' },
    { fecha:'2026-05-18', tipo:'ingreso', categoria:'Ecografía', descripcion:'Ecografía abdominal', sede:'B', valor:140000, responsable:'Dra. Camila Torres' },
    { fecha:'2026-05-18', tipo:'egreso', categoria:'Arriendo', descripcion:'Arriendo La Colina', sede:'B', valor:520000, responsable:'Administración' },
    { fecha:'2026-05-15', tipo:'ingreso', categoria:'Cirugía', descripcion:'Cirugía dental Rocky', sede:'A', valor:390000, responsable:'Dr. Juan Martínez' },
    { fecha:'2026-05-15', tipo:'egreso', categoria:'Nómina', descripcion:'Nómina quincena 1', sede:'A', valor:2800000, responsable:'Administración' },
    { fecha:'2026-05-10', tipo:'ingreso', categoria:'Hospitalización', descripcion:'UCI veterinaria 3 días', sede:'A', valor:850000, responsable:'Dr. Juan Martínez' },
    { fecha:'2026-05-10', tipo:'egreso', categoria:'Proveedor', descripcion:'Pago Laboratorio Central', sede:'A', valor:560000, responsable:'Administración' },
    { fecha:'2026-05-05', tipo:'ingreso', categoria:'Peluquería', descripcion:'Varios servicios semana', sede:'B', valor:320000, responsable:'Luis Mora' },
    { fecha:'2026-05-05', tipo:'egreso', categoria:'Publicidad', descripcion:'Pauta digital Instagram', sede:'A', valor:200000, responsable:'Administración' },
    { fecha:'2026-05-01', tipo:'ingreso', categoria:'Consulta médica', descripcion:'Consultas primera semana', sede:'A', valor:510000, responsable:'Dr. Juan Martínez' },
    { fecha:'2026-05-01', tipo:'egreso', categoria:'Servicios', descripcion:'Internet y teléfono', sede:'A', valor:95000, responsable:'Administración' },
  ]
};

const CATEGORIAS_INGRESO = ['Consulta médica','Cirugía','Peluquería','Vacunación','Hospitalización','Laboratorio','Ecografía','Producto','Otro'];
const CATEGORIAS_EGRESO  = ['Insumos','Proveedor','Nómina','Arriendo','Servicios','Publicidad','Equipos','Otro'];

// ═══════════════════════════════════════════════════════
// GOOGLE SHEETS
// ═══════════════════════════════════════════════════════
async function readGoogleSheet(sheetId) {
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('No se pudo leer el Sheet');
  const csv = await res.text();
  return parseCSV(csv);
}

function parseCSV(csv) {
  const lines = csv.trim().split('\n');
  if (lines.length < 2) return [];
  return lines.slice(1).map(line => {
    const cols = line.match(/(".*?"|[^,]+)(?=,|$)/g) || [];
    const clean = cols.map(c => c.replace(/^"|"$/g, '').trim());
    return {
      fecha: clean[0] || '',
      tipo: (clean[1] || '').toLowerCase(),
      categoria: clean[2] || '',
      descripcion: clean[3] || '',
      sede: clean[4] || 'A',
      valor: parseInt((clean[5] || '0').replace(/\D/g, '')) || 0,
      responsable: clean[6] || '',
    };
  }).filter(r => r.fecha && r.tipo && r.valor > 0);
}

// ═══════════════════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════════════════
const fmt = n => '$' + Number(n).toLocaleString('es-CO');
const today = () => new Date().toISOString().split('T')[0];
const pct = (a, b) => b === 0 ? 0 : Math.round((a / b) * 100);

function getWeekRange() {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const mon = new Date(now.setDate(diff));
  const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
  return [mon.toISOString().split('T')[0], sun.toISOString().split('T')[0]];
}

function getMonthRange() {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
  const last = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
  return [first, last];
}

function computeBalance(movimientos, desde, hasta) {
  const filtered = movimientos.filter(m => m.fecha >= desde && m.fecha <= hasta);
  const ingresos = filtered.filter(m => m.tipo === 'ingreso').reduce((s, m) => s + m.valor, 0);
  const egresos = filtered.filter(m => m.tipo === 'egreso').reduce((s, m) => s + m.valor, 0);
  const balance = ingresos - egresos;
  const porCategoria = {};
  filtered.forEach(m => {
    if (!porCategoria[m.categoria]) porCategoria[m.categoria] = { ingreso: 0, egreso: 0 };
    porCategoria[m.categoria][m.tipo] = (porCategoria[m.categoria][m.tipo] || 0) + m.valor;
  });
  const porSede = {
    A: {
      ingresos: filtered.filter(m => m.sede === 'A' && m.tipo === 'ingreso').reduce((s, m) => s + m.valor, 0),
      egresos: filtered.filter(m => m.sede === 'A' && m.tipo === 'egreso').reduce((s, m) => s + m.valor, 0)
    },
    B: {
      ingresos: filtered.filter(m => m.sede === 'B' && m.tipo === 'ingreso').reduce((s, m) => s + m.valor, 0),
      egresos: filtered.filter(m => m.sede === 'B' && m.tipo === 'egreso').reduce((s, m) => s + m.valor, 0)
    },
  };
  return { ingresos, egresos, balance, porCategoria, porSede, movimientos: filtered };
}

function generateAlerts(dia, semana, mes) {
  const alerts = [];
  if (dia.balance < 0) alerts.push({ level: 'danger', msg: `El día cerró en negativo: ${fmt(dia.balance)}` });
  if (dia.egresos > dia.ingresos * 0.6) alerts.push({ level: 'warn', msg: `Los gastos de hoy superan el 60% de los ingresos` });
  if (semana.porSede.B.ingresos < semana.porSede.A.ingresos * 0.4) alerts.push({ level: 'warn', msg: `Sede B genera menos del 40% de Sede A esta semana` });
  if (mes.balance > 0) alerts.push({ level: 'ok', msg: `El mes va rentable: utilidad acumulada ${fmt(mes.balance)}` });
  if (dia.ingresos > 500000) alerts.push({ level: 'ok', msg: `Buen día: ingresos superaron $500.000` });
  if (mes.egresos > mes.ingresos * 0.7) alerts.push({ level: 'danger', msg: `Gastos del mes superan el 70% de ingresos — revisar urgente` });
  return alerts;
}

// ═══════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');

  :root {
    --ink:#0a0b0f;--surface:#111318;--card:#181b24;--border:#222636;--line:#2a2f42;
    --text:#dde1f0;--soft:#7a80a0;--dim:#4a5070;
    --green:#2dd4a0;--green-bg:rgba(45,212,160,0.08);--green-line:rgba(45,212,160,0.25);
    --red:#f25c6e;--red-bg:rgba(242,92,110,0.08);--red-line:rgba(242,92,110,0.25);
    --amber:#f0a500;--amber-bg:rgba(240,165,0,0.08);--amber-line:rgba(240,165,0,0.25);
    --blue:#4d8ef0;--blue-bg:rgba(77,142,240,0.08);
    --A:#2dd4a0;--B:#f25c6e;
  }
  *{margin:0;padding:0;box-sizing:border-box;}
  html,body{background:var(--ink);color:var(--text);font-family:'DM Sans',sans-serif;min-height:100vh;-webkit-font-smoothing:antialiased;}

  /* LAYOUT */
  .app{display:flex;min-height:100vh;}
  .sidebar{width:64px;background:var(--surface);border-right:1px solid var(--border);display:flex;flex-direction:column;align-items:center;padding:20px 0;gap:6px;position:fixed;top:0;left:0;bottom:0;z-index:100;}
  .sb-logo{width:36px;height:36px;background:var(--green);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.1rem;margin-bottom:16px;flex-shrink:0;}
  .sb-btn{width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1rem;cursor:pointer;border:none;background:transparent;color:var(--dim);transition:all 0.15s;position:relative;}
  .sb-btn:hover{background:var(--card);color:var(--text);}
  .sb-btn.active{background:var(--green-bg);color:var(--green);}
  .sb-dot{position:absolute;top:6px;right:6px;width:6px;height:6px;background:var(--red);border-radius:50%;border:2px solid var(--surface);}
  .sb-divider{width:24px;height:1px;background:var(--border);margin:8px 0;}
  .sb-bottom{margin-top:auto;display:flex;flex-direction:column;align-items:center;gap:6px;}

  .main{margin-left:64px;flex:1;display:flex;flex-direction:column;}

  /* TOPBAR */
  .topbar{height:56px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;padding:0 24px;position:sticky;top:0;z-index:50;}
  .topbar-left{display:flex;align-items:center;gap:12px;}
  .topbar-title{font-family:'Syne',sans-serif;font-size:1rem;font-weight:700;letter-spacing:-0.3px;}
  .topbar-date{font-family:'DM Mono',monospace;font-size:0.7rem;color:var(--soft);background:var(--card);padding:3px 10px;border-radius:20px;border:1px solid var(--border);}
  .live-pill{display:flex;align-items:center;gap:5px;font-size:0.68rem;color:var(--green);font-family:'DM Mono',monospace;background:var(--green-bg);border:1px solid var(--green-line);padding:3px 10px;border-radius:20px;}
  .live-dot{width:5px;height:5px;background:var(--green);border-radius:50%;animation:pulse 2s infinite;}
  @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.4;transform:scale(0.8)}}
  .topbar-right{display:flex;align-items:center;gap:8px;}
  .profile-btn{display:flex;align-items:center;gap:7px;padding:5px 12px;border-radius:8px;background:var(--card);border:1px solid var(--border);cursor:pointer;font-size:0.78rem;color:var(--soft);font-family:'DM Sans',sans-serif;}
  .profile-avatar{width:24px;height:24px;border-radius:6px;background:var(--green-bg);border:1px solid var(--green-line);display:flex;align-items:center;justify-content:center;font-size:0.7rem;color:var(--green);font-weight:700;}
  .btn-connect{display:flex;align-items:center;gap:6px;padding:6px 14px;border-radius:8px;border:1.5px dashed var(--line);background:transparent;color:var(--soft);font-size:0.75rem;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all 0.15s;}
  .btn-connect:hover{border-color:var(--green);color:var(--green);background:var(--green-bg);}
  .btn-connect.connected{border-style:solid;border-color:var(--green-line);color:var(--green);background:var(--green-bg);}
  .btn-wa{display:flex;align-items:center;gap:6px;padding:6px 14px;border-radius:8px;border:none;background:linear-gradient(135deg,#25d366,#128c7e);color:white;font-size:0.75rem;font-family:'DM Sans',sans-serif;font-weight:600;cursor:pointer;transition:opacity 0.15s;opacity:0.5;}
  .btn-wa.ready{opacity:1;}

  /* PROFILE MENU */
  .profile-menu{position:absolute;top:48px;right:0;background:var(--card);border:1px solid var(--border);border-radius:10px;overflow:hidden;min-width:140px;box-shadow:0 8px 24px rgba(0,0,0,0.4);z-index:200;}
  .profile-option{padding:10px 16px;font-size:0.8rem;cursor:pointer;transition:background 0.1s;color:var(--soft);}
  .profile-option:hover{background:var(--surface);color:var(--text);}
  .profile-option.active{color:var(--green);background:var(--green-bg);}

  /* CONTENT */
  .content{padding:24px;flex:1;}

  /* PERIOD TABS */
  .period-tabs{display:flex;gap:4px;background:var(--card);border:1px solid var(--border);border-radius:10px;padding:3px;margin-bottom:24px;width:fit-content;}
  .period-tab{padding:6px 18px;border-radius:7px;font-size:0.78rem;font-weight:500;cursor:pointer;border:none;background:transparent;color:var(--soft);font-family:'DM Sans',sans-serif;transition:all 0.15s;}
  .period-tab.active{background:var(--surface);color:var(--text);border:1px solid var(--border);}

  /* BALANCE CARD */
  .balance-card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:24px;margin-bottom:20px;position:relative;overflow:hidden;}
  .balance-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--green),var(--blue),var(--amber));}
  .balance-label{font-size:0.65rem;font-family:'DM Mono',monospace;letter-spacing:1.5px;text-transform:uppercase;color:var(--dim);margin-bottom:8px;}
  .balance-val{font-family:'Syne',sans-serif;font-size:2.4rem;font-weight:800;line-height:1;margin-bottom:6px;letter-spacing:-1px;}
  .balance-val.pos{color:var(--green);}
  .balance-val.neg{color:var(--red);}
  .balance-meta{font-size:0.78rem;color:var(--soft);}
  .balance-row{display:flex;gap:24px;margin-top:16px;padding-top:16px;border-top:1px solid var(--border);flex-wrap:wrap;}
  .balance-item{display:flex;flex-direction:column;gap:3px;}
  .balance-item-label{font-size:0.62rem;font-family:'DM Mono',monospace;text-transform:uppercase;letter-spacing:1px;color:var(--dim);}
  .balance-item-val{font-family:'Syne',sans-serif;font-size:1rem;font-weight:700;}

  /* KPI GRID */
  .kpi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px;}
  .kpi{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:18px 20px;position:relative;overflow:hidden;cursor:default;}
  .kpi::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;}
  .kpi.g::after{background:linear-gradient(90deg,var(--green),transparent);}
  .kpi.r::after{background:linear-gradient(90deg,var(--red),transparent);}
  .kpi.a::after{background:linear-gradient(90deg,var(--amber),transparent);}
  .kpi.b::after{background:linear-gradient(90deg,var(--blue),transparent);}
  .kpi-label{font-size:0.65rem;font-family:'DM Mono',monospace;letter-spacing:1.5px;text-transform:uppercase;color:var(--dim);margin-bottom:10px;}
  .kpi-val{font-family:'Syne',sans-serif;font-size:1.7rem;font-weight:700;line-height:1;margin-bottom:8px;}
  .kpi-val.g{color:var(--green);}
  .kpi-val.r{color:var(--red);}
  .kpi-val.a{color:var(--amber);}
  .kpi-val.b{color:var(--blue);}
  .kpi-sub{font-size:0.72rem;color:var(--soft);}

  /* GRID */
  .grid2{display:grid;grid-template-columns:3fr 2fr;gap:16px;margin-bottom:16px;}
  .grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:16px;}

  /* PANEL */
  .panel{background:var(--card);border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-bottom:16px;}
  .panel-head{padding:14px 20px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;}
  .panel-title{font-family:'Syne',sans-serif;font-size:0.85rem;font-weight:700;letter-spacing:-0.2px;}
  .panel-badge{font-family:'DM Mono',monospace;font-size:0.65rem;color:var(--soft);background:var(--surface);border:1px solid var(--border);padding:2px 8px;border-radius:20px;}

  /* TABLE */
  .tbl{width:100%;border-collapse:collapse;}
  .tbl th{text-align:left;font-size:0.6rem;letter-spacing:1.5px;text-transform:uppercase;color:var(--dim);padding:8px 20px;border-bottom:1px solid var(--border);font-weight:500;font-family:'DM Mono',monospace;background:var(--surface);}
  .tbl td{padding:10px 20px;font-size:0.8rem;border-bottom:1px solid var(--border);}
  .tbl tr:last-child td{border-bottom:none;}
  .tbl tr:hover td{background:rgba(255,255,255,0.015);}
  .mono{font-family:'DM Mono',monospace;font-size:0.75rem;}
  .tag{display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:20px;font-size:0.65rem;font-weight:500;white-space:nowrap;font-family:'DM Mono',monospace;}
  .tag-in{background:var(--green-bg);color:var(--green);border:1px solid var(--green-line);}
  .tag-out{background:var(--red-bg);color:var(--red);border:1px solid var(--red-line);}
  .tag-A{background:var(--green-bg);color:var(--green);}
  .tag-B{background:var(--red-bg);color:var(--red);}

  /* BAR */
  .bar-wrap{padding:16px 20px 12px;}
  .bar-row{display:flex;align-items:center;gap:10px;margin-bottom:10px;}
  .bar-label{width:90px;font-size:0.72rem;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .bar-track{flex:1;height:6px;background:var(--surface);border-radius:3px;overflow:hidden;}
  .bar-fill{height:100%;border-radius:3px;transition:width 0.6s ease;}
  .bar-fill.g{background:var(--green);}
  .bar-fill.r{background:var(--red);}
  .bar-val{width:80px;text-align:right;font-family:'DM Mono',monospace;font-size:0.7rem;color:var(--soft);}

  /* ALERT */
  .alert-list{display:flex;flex-direction:column;}
  .alert-item{display:flex;align-items:flex-start;gap:10px;padding:12px 20px;border-bottom:1px solid var(--border);font-size:0.8rem;}
  .alert-item:last-child{border-bottom:none;}
  .alert-item.danger{background:var(--red-bg);}
  .alert-item.warn{background:var(--amber-bg);}
  .alert-item.ok{background:var(--green-bg);}
  .alert-icon{font-size:0.9rem;flex-shrink:0;margin-top:1px;}

  /* CONNECT PANEL */
  .connect-panel{background:var(--card);border:2px dashed var(--border);border-radius:14px;padding:24px;margin-bottom:16px;}
  .connect-panel.active{border-style:solid;border-color:var(--green-line);background:var(--green-bg);}
  .connect-title{font-family:'Syne',sans-serif;font-size:0.95rem;font-weight:700;margin-bottom:8px;}
  .connect-desc{font-size:0.8rem;color:var(--soft);line-height:1.6;margin-bottom:16px;}
  .connect-input{display:flex;gap:8px;}
  .connect-input input{flex:1;background:var(--surface);border:1.5px solid var(--line);border-radius:9px;padding:10px 14px;color:var(--text);font-family:'DM Mono',monospace;font-size:0.82rem;outline:none;}
  .connect-input input:focus{border-color:var(--green);}
  .btn-go{padding:10px 20px;background:var(--green);color:var(--ink);border:none;border-radius:9px;font-weight:700;font-size:0.82rem;cursor:pointer;white-space:nowrap;font-family:'DM Sans',sans-serif;}
  .btn-go:disabled{opacity:0.5;cursor:not-allowed;}
  .connect-hint{font-size:0.72rem;color:var(--dim);line-height:1.7;margin-top:14px;padding:12px;background:var(--surface);border-radius:8px;border:1px solid var(--border);}
  .connect-hint code{font-family:'DM Mono',monospace;color:var(--amber);background:var(--amber-bg);padding:1px 5px;border-radius:4px;}

  /* EMPTY */
  .empty{padding:32px;text-align:center;color:var(--dim);font-size:0.82rem;}

  /* DEMO BADGE */
  .demo-badge{display:inline-flex;align-items:center;gap:5px;font-size:0.65rem;font-family:'DM Mono',monospace;background:var(--amber-bg);border:1px solid var(--amber-line);color:var(--amber);padding:3px 10px;border-radius:20px;}

  /* WA MODAL / MODAL */
  .overlay{position:fixed;inset:0;background:rgba(10,11,15,0.85);backdrop-filter:blur(6px);z-index:500;display:flex;align-items:center;justify-content:center;padding:20px;}
  .modal{background:var(--card);border:1px solid var(--line);border-radius:18px;width:100%;max-width:460px;padding:28px;animation:pop 0.2s ease;max-height:90vh;overflow-y:auto;}
  @keyframes pop{from{transform:scale(0.95);opacity:0}to{transform:scale(1);opacity:1}}
  .modal-title{font-family:'Syne',sans-serif;font-size:1.1rem;font-weight:700;margin-bottom:6px;}
  .modal-desc{font-size:0.8rem;color:var(--soft);margin-bottom:20px;line-height:1.6;}
  .modal-field{margin-bottom:14px;}
  .modal-field label{display:block;font-size:0.62rem;font-family:'DM Mono',monospace;text-transform:uppercase;letter-spacing:1px;color:var(--dim);margin-bottom:6px;}
  .modal-field input,.modal-field select,.modal-field textarea{width:100%;background:var(--surface);border:1.5px solid var(--line);border-radius:9px;padding:10px 14px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:0.85rem;outline:none;}
  .modal-field select{appearance:none;cursor:pointer;}
  .modal-field textarea{resize:vertical;min-height:70px;}
  .modal-field input:focus,.modal-field select:focus,.modal-field textarea:focus{border-color:var(--green);}
  .modal-foot{display:flex;gap:8px;margin-top:20px;}
  .btn-cancel{flex:1;background:transparent;border:1.5px solid var(--line);border-radius:9px;padding:10px;color:var(--soft);font-family:'DM Sans',sans-serif;font-size:0.85rem;cursor:pointer;}
  .btn-save{flex:2;background:var(--green);border:none;border-radius:9px;padding:10px;color:var(--ink);font-family:'DM Sans',sans-serif;font-weight:700;font-size:0.85rem;cursor:pointer;}
  .btn-save-wa{flex:2;background:linear-gradient(135deg,#25d366,#128c7e);border:none;border-radius:9px;padding:10px;color:white;font-family:'DM Sans',sans-serif;font-weight:700;font-size:0.85rem;cursor:pointer;}
  .info-box{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:12px 14px;font-size:0.75rem;color:var(--soft);line-height:1.6;margin-bottom:14px;}
  .info-box code{font-family:'DM Mono',monospace;color:var(--green);background:var(--green-bg);padding:1px 5px;border-radius:4px;}

  /* TIPO SELECTOR */
  .tipo-selector{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;}
  .tipo-btn{padding:12px;border-radius:10px;border:1.5px solid var(--line);background:transparent;color:var(--soft);font-family:'DM Sans',sans-serif;font-size:0.85rem;cursor:pointer;transition:all 0.15s;text-align:center;}
  .tipo-btn.in.active{border-color:var(--green-line);background:var(--green-bg);color:var(--green);}
  .tipo-btn.out.active{border-color:var(--red-line);background:var(--red-bg);color:var(--red);}

  /* REGISTRAR SECTION */
  .reg-card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:24px;margin-bottom:20px;}
  .reg-title{font-family:'Syne',sans-serif;font-size:1rem;font-weight:700;margin-bottom:4px;}
  .reg-sub{font-size:0.78rem;color:var(--soft);margin-bottom:20px;}
  .reg-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .reg-field{display:flex;flex-direction:column;gap:6px;}
  .reg-field.full{grid-column:1/-1;}
  .reg-label{font-size:0.62rem;font-family:'DM Mono',monospace;text-transform:uppercase;letter-spacing:1px;color:var(--dim);}
  .reg-input{background:var(--surface);border:1.5px solid var(--line);border-radius:9px;padding:10px 14px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:0.85rem;outline:none;width:100%;}
  .reg-input:focus{border-color:var(--green);}
  select.reg-input{appearance:none;cursor:pointer;}
  .reg-actions{display:flex;gap:8px;margin-top:16px;}
  .btn-reg{flex:1;padding:12px;border-radius:10px;border:none;font-family:'DM Sans',sans-serif;font-weight:700;font-size:0.85rem;cursor:pointer;transition:all 0.15s;}
  .btn-reg.ingreso{background:var(--green);color:var(--ink);}
  .btn-reg.egreso{background:var(--red);color:white;}
  .btn-reg:disabled{opacity:0.4;cursor:not-allowed;}
  .success-toast{position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:var(--green);color:var(--ink);padding:10px 20px;border-radius:20px;font-weight:700;font-size:0.82rem;font-family:'DM Sans',sans-serif;z-index:600;animation:fadeup 0.3s ease;}
  @keyframes fadeup{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}

  /* MOBILE BOTTOM NAV */
  .bottom-nav{display:none;position:fixed;bottom:0;left:0;right:0;background:var(--surface);border-top:1px solid var(--border);z-index:100;padding:6px 0 max(6px,env(safe-area-inset-bottom));}
  .bn-items{display:flex;justify-content:space-around;align-items:center;}
  .bn-btn{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 12px;border:none;background:transparent;color:var(--dim);cursor:pointer;border-radius:10px;min-width:52px;transition:all 0.15s;}
  .bn-btn.active{color:var(--green);}
  .bn-icon{font-size:1.2rem;line-height:1;}
  .bn-label{font-size:0.55rem;font-family:'DM Mono',monospace;letter-spacing:0.5px;text-transform:uppercase;}
  .bn-badge{position:absolute;top:2px;right:8px;width:7px;height:7px;background:var(--red);border-radius:50%;border:1.5px solid var(--surface);}
  .bn-btn-wrap{position:relative;}

  /* FAB for mobile registrar */
  .fab{display:none;position:fixed;bottom:72px;right:20px;width:52px;height:52px;border-radius:50%;background:var(--green);border:none;font-size:1.4rem;cursor:pointer;box-shadow:0 4px 20px rgba(45,212,160,0.4);z-index:99;align-items:center;justify-content:center;color:var(--ink);transition:transform 0.15s;}
  .fab:active{transform:scale(0.92);}

  @media(max-width:800px){
    .sidebar{display:none;}
    .main{margin-left:0;}
    .bottom-nav{display:block;}
    .fab{display:flex;}
    .content{padding:16px;padding-bottom:80px;}
    .kpi-grid{grid-template-columns:1fr 1fr;}
    .grid2,.grid3{grid-template-columns:1fr;}
    .topbar{padding:0 16px;height:52px;}
    .topbar-date{display:none;}
    .btn-connect{display:none;}
    .btn-wa{display:none;}
    .topbar-title{font-size:0.9rem;}
    .balance-val{font-size:1.8rem;}
    .balance-row{gap:14px;}
    .reg-grid{grid-template-columns:1fr;}
    .reg-field.full{grid-column:1;}
    .tbl th,.tbl td{padding:8px 12px;}
    .bar-label{width:70px;}
    .profile-btn span{display:none;}
    .kpi-val{font-size:1.3rem;}
  }
`;

// ═══════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════
export default function VetDashboard() {
  const [section, setSection] = useState('dashboard');
  const [period, setPeriod] = useState('dia');
  const [profile, setProfile] = useState('owner');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [sheetId, setSheetId] = useState('');
  const [sheetInput, setSheetInput] = useState('');
  const [data, setData] = useState(DEMO_DATA.movimientos);
  const [isDemo, setIsDemo] = useState(true);
  const [loading, setLoading] = useState(false);
  const [connError, setConnError] = useState('');
  const [showWA, setShowWA] = useState(false);
  const [waPhone, setWaPhone] = useState('');
  const [waHour, setWaHour] = useState('20');
  const [waConfig, setWaConfig] = useState(null);
  const [dateStr, setDateStr] = useState('');
  const [timeStr, setTimeStr] = useState('');
  const [toast, setToast] = useState('');

  // Registrar form state
  const [regTipo, setRegTipo] = useState('ingreso');
  const [regFecha, setRegFecha] = useState(today());
  const [regCategoria, setRegCategoria] = useState('');
  const [regDescripcion, setRegDescripcion] = useState('');
  const [regSede, setRegSede] = useState('A');
  const [regValor, setRegValor] = useState('');
  const [regResponsable, setRegResponsable] = useState('');

  useEffect(() => {
    const tick = () => {
      const n = new Date();
      setTimeStr(n.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }));
      setDateStr(n.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!sheetId) return;
    const id = setInterval(() => connectSheet(sheetId), 5 * 60 * 1000);
    return () => clearInterval(id);
  }, [sheetId]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  async function connectSheet(id) {
    setLoading(true); setConnError('');
    try {
      const rows = await readGoogleSheet(id);
      if (rows.length === 0) throw new Error('El Sheet está vacío o no tiene el formato esperado');
      setData(rows);
      setSheetId(id);
      setIsDemo(false);
    } catch (e) {
      setConnError(e.message || 'No se pudo conectar. Verifica el ID y que el Sheet sea público.');
    }
    setLoading(false);
  }

  function registrarMovimiento() {
    const valorNum = parseInt(regValor.replace(/\D/g, '')) || 0;
    if (!regCategoria || !regDescripcion || valorNum === 0) return;
    const nuevo = {
      fecha: regFecha,
      tipo: regTipo,
      categoria: regCategoria,
      descripcion: regDescripcion,
      sede: regSede,
      valor: valorNum,
      responsable: regResponsable || 'Manual',
    };
    setData(prev => [nuevo, ...prev]);
    setRegDescripcion(''); setRegValor(''); setRegCategoria('');
    setToast(`✓ ${regTipo === 'ingreso' ? 'Ingreso' : 'Egreso'} registrado — ${fmt(valorNum)}`);
  }

  const hoy = today();
  const [wStart, wEnd] = getWeekRange();
  const [mStart, mEnd] = getMonthRange();

  const balDia = computeBalance(data, hoy, hoy);
  const balSemana = computeBalance(data, wStart, wEnd);
  const balMes = computeBalance(data, mStart, mEnd);

  const bal = period === 'dia' ? balDia : period === 'semana' ? balSemana : balMes;
  const alerts = generateAlerts(balDia, balSemana, balMes);
  const dangerCount = alerts.filter(a => a.level === 'danger').length;

  const periodLabel = { dia: 'Hoy', semana: 'Esta semana', mes: 'Este mes' };

  const catMap = {};
  bal.movimientos.forEach(m => {
    if (!catMap[m.categoria]) catMap[m.categoria] = { ingreso: 0, egreso: 0 };
    catMap[m.categoria][m.tipo] += m.valor;
  });
  const topCats = Object.entries(catMap).sort((a, b) => (b[1].ingreso + b[1].egreso) - (a[1].ingreso + a[1].egreso)).slice(0, 6);
  const maxCat = Math.max(...topCats.map(([, v]) => v.ingreso + v.egreso), 1);

  const alertIcon = l => l === 'danger' ? '🔴' : l === 'warn' ? '⚠️' : '✅';

  const navItem = (id, icon, label, badge) => (
    <button className={`sb-btn ${section === id ? 'active' : ''}`} onClick={() => setSection(id)} title={label}>
      {icon}
      {badge > 0 && <span className="sb-dot"></span>}
    </button>
  );

  const bnItem = (id, icon, label, badge) => (
    <div className="bn-btn-wrap">
      <button className={`bn-btn ${section === id ? 'active' : ''}`} onClick={() => setSection(id)}>
        <span className="bn-icon">{icon}</span>
        <span className="bn-label">{label}</span>
      </button>
      {badge > 0 && <span className="bn-badge"></span>}
    </div>
  );

  const cats = regTipo === 'ingreso' ? CATEGORIAS_INGRESO : CATEGORIAS_EGRESO;

  return (
    <>
      <style>{css}</style>
      <div className="app">

        {/* SIDEBAR (desktop) */}
        <aside className="sidebar">
          <div className="sb-logo">🐾</div>
          {navItem('dashboard', '📊', 'Dashboard')}
          {navItem('movimientos', '📋', 'Movimientos')}
          {navItem('registrar', '➕', 'Registrar')}
          {navItem('sedes', '🏥', 'Sedes')}
          <div className="sb-divider"></div>
          {navItem('alertas', '🔔', 'Alertas', dangerCount)}
          {navItem('conexion', '🔗', 'Conectar Sheet')}
        </aside>

        {/* MAIN */}
        <div className="main">

          {/* TOPBAR */}
          <header className="topbar">
            <div className="topbar-left">
              <span className="topbar-title">🐾 VetControl</span>
              <span className="topbar-date">{dateStr} · {timeStr}</span>
              <span className="live-pill"><span className="live-dot"></span>{isDemo ? 'Demo' : 'En vivo'}</span>
              {isDemo && <span className="demo-badge">⚠ Demo</span>}
            </div>
            <div className="topbar-right" style={{ position: 'relative' }}>
              <button className={`btn-connect ${!isDemo ? 'connected' : ''}`} onClick={() => setSection('conexion')}>
                {isDemo ? '🔗 Conectar Sheet' : '✓ Conectado'}
              </button>
              <button className={`btn-wa ${waConfig ? 'ready' : ''}`} onClick={() => setShowWA(true)}>
                💬 {waConfig ? `${waConfig.hour}:00` : 'WhatsApp'}
              </button>
              <div className="profile-btn" onClick={() => setShowProfileMenu(v => !v)}>
                <div className="profile-avatar">{profile === 'owner' ? 'D' : 'C'}</div>
                <span>{profile === 'owner' ? 'Dueño' : 'Contador'}</span> ▾
              </div>
              {showProfileMenu && (
                <div className="profile-menu">
                  {[['owner', '👤 Dueño'], ['contador', '📊 Contador']].map(([id, label]) => (
                    <div key={id} className={`profile-option ${profile === id ? 'active' : ''}`}
                      onClick={() => { setProfile(id); setShowProfileMenu(false); }}>
                      {label}{profile === id ? ' ✓' : ''}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </header>

          {/* CONTENT */}
          <div className="content" onClick={() => setShowProfileMenu(false)}>

            {/* ── DASHBOARD ── */}
            {section === 'dashboard' && (
              <>
                <div className="period-tabs">
                  {[['dia','Hoy'],['semana','Semana'],['mes','Mes']].map(([id,label])=>(
                    <button key={id} className={`period-tab ${period===id?'active':''}`} onClick={()=>setPeriod(id)}>{label}</button>
                  ))}
                </div>

                <div className="balance-card">
                  <div className="balance-label">Balance · {periodLabel[period]}</div>
                  <div className={`balance-val ${bal.balance >= 0 ? 'pos' : 'neg'}`}>{fmt(bal.balance)}</div>
                  <div className="balance-meta">{bal.movimientos.length} movimientos registrados</div>
                  <div className="balance-row">
                    <div className="balance-item">
                      <span className="balance-item-label">Ingresos</span>
                      <span className="balance-item-val" style={{color:'var(--green)'}}>{fmt(bal.ingresos)}</span>
                    </div>
                    <div className="balance-item">
                      <span className="balance-item-label">Egresos</span>
                      <span className="balance-item-val" style={{color:'var(--red)'}}>{fmt(bal.egresos)}</span>
                    </div>
                    <div className="balance-item">
                      <span className="balance-item-label">Margen</span>
                      <span className="balance-item-val" style={{color:'var(--amber)'}}>
                        {bal.ingresos > 0 ? pct(bal.balance, bal.ingresos) : 0}%
                      </span>
                    </div>
                    <div className="balance-item">
                      <span className="balance-item-label">Sede A</span>
                      <span className="balance-item-val" style={{color:'var(--green)'}}>{fmt(bal.porSede.A.ingresos - bal.porSede.A.egresos)}</span>
                    </div>
                    <div className="balance-item">
                      <span className="balance-item-label">Sede B</span>
                      <span className="balance-item-val" style={{color:'var(--red)'}}>{fmt(bal.porSede.B.ingresos - bal.porSede.B.egresos)}</span>
                    </div>
                  </div>
                </div>

                <div className="kpi-grid">
                  <div className="kpi g">
                    <div className="kpi-label">Ingresos</div>
                    <div className="kpi-val g">{fmt(bal.ingresos)}</div>
                    <div className="kpi-sub">{bal.movimientos.filter(m=>m.tipo==='ingreso').length} entradas</div>
                  </div>
                  <div className="kpi r">
                    <div className="kpi-label">Egresos</div>
                    <div className="kpi-val r">{fmt(bal.egresos)}</div>
                    <div className="kpi-sub">{bal.movimientos.filter(m=>m.tipo==='egreso').length} salidas</div>
                  </div>
                  <div className="kpi a">
                    <div className="kpi-label">Margen neto</div>
                    <div className={`kpi-val ${bal.balance>=0?'g':'r'}`}>{bal.ingresos>0?pct(bal.balance,bal.ingresos):0}%</div>
                    <div className="kpi-sub">{bal.balance>=0?'Rentable':'Negativo'}</div>
                  </div>
                  <div className="kpi b">
                    <div className="kpi-label">Transacciones</div>
                    <div className="kpi-val b">{bal.movimientos.length}</div>
                    <div className="kpi-sub">{periodLabel[period]}</div>
                  </div>
                </div>

                <div className="grid2">
                  <div className="panel">
                    <div className="panel-head">
                      <span className="panel-title">Por categoría</span>
                      <span className="panel-badge">{periodLabel[period]}</span>
                    </div>
                    <div className="bar-wrap">
                      {topCats.length === 0 && <div className="empty">Sin datos</div>}
                      {topCats.map(([cat, vals]) => (
                        <div key={cat} className="bar-row">
                          <span className="bar-label">{cat}</span>
                          <div className="bar-track">
                            <div className="bar-fill g" style={{width:`${pct(vals.ingreso,maxCat)}%`}}></div>
                          </div>
                          <span className="bar-val">{fmt(vals.ingreso)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="panel">
                    <div className="panel-head">
                      <span className="panel-title">Alertas activas</span>
                      <span className="panel-badge">{alerts.length}</span>
                    </div>
                    <div className="alert-list">
                      {alerts.map((a, i) => (
                        <div key={i} className={`alert-item ${a.level}`}>
                          <span className="alert-icon">{alertIcon(a.level)}</span>
                          {a.msg}
                        </div>
                      ))}
                      {alerts.length === 0 && <div className="empty">Sin alertas</div>}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ── MOVIMIENTOS ── */}
            {section === 'movimientos' && (
              <>
                <div className="period-tabs">
                  {[['dia','Hoy'],['semana','Semana'],['mes','Mes']].map(([id,label])=>(
                    <button key={id} className={`period-tab ${period===id?'active':''}`} onClick={()=>setPeriod(id)}>{label}</button>
                  ))}
                </div>
                <div className="panel">
                  <div className="panel-head">
                    <span className="panel-title">Movimientos · {periodLabel[period]}</span>
                    <span className="panel-badge">{bal.movimientos.length} registros</span>
                  </div>
                  {bal.movimientos.length === 0
                    ? <div className="empty">Sin movimientos en este período</div>
                    : <div style={{overflowX:'auto'}}>
                        <table className="tbl">
                          <thead>
                            <tr>
                              <th>Fecha</th>
                              <th>Tipo</th>
                              <th>Categoría</th>
                              <th>Descripción</th>
                              <th>Sede</th>
                              <th>Valor</th>
                              {profile==='owner' && <th>Responsable</th>}
                            </tr>
                          </thead>
                          <tbody>
                            {bal.movimientos.map((m, i) => (
                              <tr key={i}>
                                <td className="mono">{m.fecha}</td>
                                <td><span className={`tag ${m.tipo==='ingreso'?'tag-in':'tag-out'}`}>{m.tipo==='ingreso'?'↑ Ingreso':'↓ Egreso'}</span></td>
                                <td style={{fontSize:'0.78rem'}}>{m.categoria}</td>
                                <td style={{color:'var(--soft)',fontSize:'0.78rem'}}>{m.descripcion}</td>
                                <td><span className={`tag tag-${m.sede}`}>Sede {m.sede}</span></td>
                                <td className="mono" style={{color:m.tipo==='ingreso'?'var(--green)':'var(--red)'}}>{fmt(m.valor)}</td>
                                {profile==='owner' && <td style={{color:'var(--soft)',fontSize:'0.75rem'}}>{m.responsable}</td>}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                  }
                </div>
              </>
            )}

            {/* ── REGISTRAR ── */}
            {section === 'registrar' && (
              <>
                <div className="reg-card">
                  <div className="reg-title">Registrar movimiento</div>
                  <div className="reg-sub">Agrega un ingreso o egreso manualmente. Los datos se guardan en esta sesión.</div>

                  <div className="tipo-selector">
                    <button className={`tipo-btn in ${regTipo==='ingreso'?'active':''}`} onClick={()=>{setRegTipo('ingreso');setRegCategoria('');}}>
                      ↑ Ingreso
                    </button>
                    <button className={`tipo-btn out ${regTipo==='egreso'?'active':''}`} onClick={()=>{setRegTipo('egreso');setRegCategoria('');}}>
                      ↓ Egreso
                    </button>
                  </div>

                  <div className="reg-grid">
                    <div className="reg-field">
                      <label className="reg-label">Fecha</label>
                      <input className="reg-input" type="date" value={regFecha} onChange={e=>setRegFecha(e.target.value)} />
                    </div>
                    <div className="reg-field">
                      <label className="reg-label">Sede</label>
                      <select className="reg-input" value={regSede} onChange={e=>setRegSede(e.target.value)}>
                        <option value="A">Sede A</option>
                        <option value="B">Sede B</option>
                      </select>
                    </div>
                    <div className="reg-field">
                      <label className="reg-label">Categoría</label>
                      <select className="reg-input" value={regCategoria} onChange={e=>setRegCategoria(e.target.value)}>
                        <option value="">Seleccionar...</option>
                        {cats.map(c=><option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="reg-field">
                      <label className="reg-label">Valor ($)</label>
                      <input className="reg-input" type="text" value={regValor} onChange={e=>setRegValor(e.target.value)} placeholder="85000" inputMode="numeric" />
                    </div>
                    <div className="reg-field full">
                      <label className="reg-label">Descripción</label>
                      <input className="reg-input" type="text" value={regDescripcion} onChange={e=>setRegDescripcion(e.target.value)} placeholder="Ej: Consulta general Rocky" />
                    </div>
                    <div className="reg-field full">
                      <label className="reg-label">Responsable</label>
                      <input className="reg-input" type="text" value={regResponsable} onChange={e=>setRegResponsable(e.target.value)} placeholder="Dr. Juan Martínez" />
                    </div>
                  </div>

                  <div className="reg-actions">
                    <button
                      className={`btn-reg ${regTipo}`}
                      disabled={!regCategoria || !regDescripcion || !regValor}
                      onClick={registrarMovimiento}
                    >
                      {regTipo === 'ingreso' ? '↑ Registrar ingreso' : '↓ Registrar egreso'}
                    </button>
                  </div>
                </div>

                {/* Últimos registros de hoy */}
                <div className="panel">
                  <div className="panel-head">
                    <span className="panel-title">Registros de hoy</span>
                    <span className="panel-badge">{balDia.movimientos.length}</span>
                  </div>
                  {balDia.movimientos.length === 0
                    ? <div className="empty">Sin movimientos hoy</div>
                    : <div style={{overflowX:'auto'}}>
                        <table className="tbl">
                          <thead><tr><th>Tipo</th><th>Categoría</th><th>Descripción</th><th>Sede</th><th>Valor</th></tr></thead>
                          <tbody>
                            {balDia.movimientos.map((m,i)=>(
                              <tr key={i}>
                                <td><span className={`tag ${m.tipo==='ingreso'?'tag-in':'tag-out'}`}>{m.tipo==='ingreso'?'↑':'↓'}</span></td>
                                <td style={{fontSize:'0.78rem'}}>{m.categoria}</td>
                                <td style={{color:'var(--soft)',fontSize:'0.78rem'}}>{m.descripcion}</td>
                                <td><span className={`tag tag-${m.sede}`}>{m.sede}</span></td>
                                <td className="mono" style={{color:m.tipo==='ingreso'?'var(--green)':'var(--red)'}}>{fmt(m.valor)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                  }
                </div>
              </>
            )}

            {/* ── SEDES ── */}
            {section === 'sedes' && (
              <>
                <div className="period-tabs">
                  {[['dia','Hoy'],['semana','Semana'],['mes','Mes']].map(([id,label])=>(
                    <button key={id} className={`period-tab ${period===id?'active':''}`} onClick={()=>setPeriod(id)}>{label}</button>
                  ))}
                </div>
                <div className="grid2">
                  {['A','B'].map(sede => {
                    const s = bal.porSede[sede];
                    const net = s.ingresos - s.egresos;
                    return (
                      <div key={sede} className="panel">
                        <div className="panel-head">
                          <span className="panel-title">Sede {sede}</span>
                          <span className="panel-badge" style={{color:net>=0?'var(--green)':'var(--red)'}}>{fmt(net)}</span>
                        </div>
                        <div style={{padding:'16px 20px',display:'flex',flexDirection:'column',gap:12}}>
                          {[['Ingresos',s.ingresos,'var(--green)'],['Egresos',s.egresos,'var(--red)'],['Utilidad',net,net>=0?'var(--green)':'var(--red)']].map(([label,val,color])=>(
                            <div key={label} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0',borderBottom:'1px solid var(--border)'}}>
                              <span style={{fontSize:'0.8rem',color:'var(--soft)'}}>{label}</span>
                              <span style={{fontFamily:'DM Mono,monospace',fontSize:'0.9rem',color}}>{fmt(val)}</span>
                            </div>
                          ))}
                          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0'}}>
                            <span style={{fontSize:'0.8rem',color:'var(--soft)'}}>Participación</span>
                            <span style={{fontFamily:'DM Mono,monospace',fontSize:'0.9rem',color:'var(--amber)'}}>
                              {bal.ingresos > 0 ? pct(s.ingresos, bal.ingresos) : 0}%
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="panel">
                  <div className="panel-head"><span className="panel-title">Egresos por categoría · {periodLabel[period]}</span></div>
                  <div className="bar-wrap">
                    {Object.entries(catMap).filter(([,v])=>v.egreso>0).sort((a,b)=>b[1].egreso-a[1].egreso).slice(0,8).map(([cat,vals])=>(
                      <div key={cat} className="bar-row">
                        <span className="bar-label">{cat}</span>
                        <div className="bar-track"><div className="bar-fill r" style={{width:`${pct(vals.egreso,Math.max(...Object.values(catMap).map(v=>v.egreso),1))}%`}}></div></div>
                        <span className="bar-val" style={{color:'var(--red)'}}>{fmt(vals.egreso)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* ── ALERTAS ── */}
            {section === 'alertas' && (
              <>
                <div style={{marginBottom:20}}>
                  <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.1rem',fontWeight:700,marginBottom:4}}>Centro de alertas</div>
                  <div style={{fontSize:'0.78rem',color:'var(--soft)'}}>Generadas automáticamente con base en los datos actuales</div>
                </div>
                <div className="grid3">
                  {[['Hoy',balDia],['Semana',balSemana],['Mes',balMes]].map(([label,b])=>(
                    <div key={label} className="panel">
                      <div className="panel-head">
                        <span className="panel-title">{label}</span>
                        <span className="panel-badge" style={{color:b.balance>=0?'var(--green)':'var(--red)'}}>{fmt(b.balance)}</span>
                      </div>
                      <div style={{padding:'14px 20px',display:'flex',flexDirection:'column',gap:6}}>
                        <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.78rem'}}>
                          <span style={{color:'var(--soft)'}}>Ingresos</span>
                          <span style={{color:'var(--green)',fontFamily:'DM Mono,monospace'}}>{fmt(b.ingresos)}</span>
                        </div>
                        <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.78rem'}}>
                          <span style={{color:'var(--soft)'}}>Egresos</span>
                          <span style={{color:'var(--red)',fontFamily:'DM Mono,monospace'}}>{fmt(b.egresos)}</span>
                        </div>
                        <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.78rem',paddingTop:6,borderTop:'1px solid var(--border)'}}>
                          <span style={{color:'var(--soft)'}}>Margen</span>
                          <span style={{color:'var(--amber)',fontFamily:'DM Mono,monospace'}}>{b.ingresos>0?pct(b.balance,b.ingresos):0}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="panel">
                  <div className="panel-head">
                    <span className="panel-title">Alertas del sistema</span>
                    <span className="panel-badge">{dangerCount} críticas</span>
                  </div>
                  <div className="alert-list">
                    {alerts.map((a, i) => (
                      <div key={i} className={`alert-item ${a.level}`}>
                        <span className="alert-icon">{alertIcon(a.level)}</span>
                        <div>
                          <div style={{fontWeight:500}}>{a.msg}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="panel">
                  <div className="panel-head"><span className="panel-title">Alerta nocturna por WhatsApp</span></div>
                  <div style={{padding:'16px 20px'}}>
                    {waConfig
                      ? <div className="alert-item ok">✅ Configurado: alerta diaria a las {waConfig.hour}:00 → {waConfig.phone}</div>
                      : <div className="alert-item warn">⚠️ No configurado. Activa la alerta nocturna para recibir el balance del día.</div>
                    }
                    <button style={{marginTop:12,width:'100%',padding:'10px',background:'linear-gradient(135deg,#25d366,#128c7e)',border:'none',borderRadius:9,color:'white',fontWeight:700,cursor:'pointer',fontFamily:'DM Sans,sans-serif'}} onClick={()=>setShowWA(true)}>
                      💬 {waConfig ? 'Editar configuración' : 'Configurar alerta WhatsApp'}
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* ── CONEXIÓN ── */}
            {section === 'conexion' && (
              <>
                <div style={{marginBottom:20}}>
                  <div style={{fontFamily:'Syne,sans-serif',fontSize:'1.1rem',fontWeight:700,marginBottom:4}}>Conectar Google Sheet</div>
                  <div style={{fontSize:'0.78rem',color:'var(--soft)'}}>El equipo sube los datos al Sheet · la app los lee automáticamente</div>
                </div>

                <div className={`connect-panel ${!isDemo?'active':''}`}>
                  {!isDemo
                    ? <>
                        <div className="connect-title">✓ Sheet conectado</div>
                        <div className="connect-desc">Los datos se actualizan automáticamente cada 5 minutos.</div>
                        <button className="btn-go" style={{background:'var(--red)'}} onClick={()=>{setIsDemo(true);setSheetId('');setData(DEMO_DATA.movimientos);}}>Desconectar</button>
                      </>
                    : <>
                        <div className="connect-title">Pega el ID de tu Google Sheet</div>
                        <div className="connect-desc">El Sheet debe estar en modo <strong>"Cualquier persona con el link puede ver"</strong>.<br/>Estructura esperada: fecha · tipo · categoría · descripción · sede · valor · responsable</div>
                        <div className="connect-input">
                          <input value={sheetInput} onChange={e=>setSheetInput(e.target.value)} placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms" />
                          <button className="btn-go" onClick={()=>connectSheet(sheetInput)} disabled={loading}>{loading?'Conectando...':'Conectar'}</button>
                        </div>
                        {connError && <div style={{color:'var(--red)',fontSize:'0.75rem',marginTop:10}}>{connError}</div>}
                        <div className="connect-hint">
                          Cómo encontrar el ID: abre tu Sheet → copia la URL → el ID es la parte entre <code>/d/</code> y <code>/edit</code><br/>
                          Ejemplo: docs.google.com/spreadsheets/d/<code style={{color:'var(--amber)'}}>1BxiMVs0XRA5nF...</code>/edit
                        </div>
                      </>
                  }
                </div>

                <div className="panel">
                  <div className="panel-head"><span className="panel-title">Estructura esperada del Sheet</span></div>
                  <div style={{overflowX:'auto'}}>
                    <table className="tbl">
                      <thead>
                        <tr><th>Columna A</th><th>Columna B</th><th>Columna C</th><th>Columna D</th><th>Columna E</th><th>Columna F</th><th>Columna G</th></tr>
                      </thead>
                      <tbody>
                        <tr><td className="mono" style={{color:'var(--soft)'}}>fecha</td><td className="mono" style={{color:'var(--soft)'}}>tipo</td><td className="mono" style={{color:'var(--soft)'}}>categoria</td><td className="mono" style={{color:'var(--soft)'}}>descripcion</td><td className="mono" style={{color:'var(--soft)'}}>sede</td><td className="mono" style={{color:'var(--soft)'}}>valor</td><td className="mono" style={{color:'var(--soft)'}}>responsable</td></tr>
                        <tr><td className="mono">2026-05-22</td><td><span className="tag tag-in">ingreso</span></td><td>Consulta médica</td><td>Consulta Rocky</td><td>A</td><td className="mono" style={{color:'var(--green)'}}>85000</td><td>Dr. Juan</td></tr>
                        <tr><td className="mono">2026-05-22</td><td><span className="tag tag-out">egreso</span></td><td>Insumos</td><td>Medicamentos</td><td>B</td><td className="mono" style={{color:'var(--red)'}}>120000</td><td>Administración</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <div style={{padding:'12px 20px',fontSize:'0.72rem',color:'var(--dim)',fontFamily:'DM Mono,monospace',borderTop:'1px solid var(--border)'}}>
                    · La primera fila debe ser el encabezado · Fecha en formato AAAA-MM-DD · Tipo: "ingreso" o "egreso" · Sede: "A" o "B" · Valor: solo números
                  </div>
                </div>
              </>
            )}

          </div>
        </div>

        {/* BOTTOM NAV (mobile) */}
        <nav className="bottom-nav">
          <div className="bn-items">
            {bnItem('dashboard', '📊', 'Dashboard')}
            {bnItem('movimientos', '📋', 'Movimientos')}
            {bnItem('registrar', '➕', 'Registrar')}
            {bnItem('sedes', '🏥', 'Sedes')}
            {bnItem('alertas', '🔔', 'Alertas', dangerCount)}
            {bnItem('conexion', '🔗', 'Sheet')}
          </div>
        </nav>

        {/* MODAL WHATSAPP */}
        {showWA && (
          <div className="overlay" onClick={e=>e.target===e.currentTarget&&setShowWA(false)}>
            <div className="modal">
              <div className="modal-title">💬 Alerta nocturna por WhatsApp</div>
              <div className="modal-desc">Configura el número y la hora para recibir el balance del día, resumen semanal y mensual.</div>
              <div className="info-box">
                Esta función requiere conectar <code>Twilio</code> o <code>WhatsApp Business API</code>. Guarda la configuración ahora — cuando actives la integración, las alertas se enviarán automáticamente.
              </div>
              <div className="modal-field">
                <label>Número WhatsApp (con indicativo)</label>
                <input value={waPhone} onChange={e=>setWaPhone(e.target.value)} placeholder="+57 300 123 4567" />
              </div>
              <div className="modal-field">
                <label>Hora del resumen diario</label>
                <input type="number" min="18" max="23" value={waHour} onChange={e=>setWaHour(e.target.value)} placeholder="20 (8pm)" />
              </div>
              <div className="modal-foot">
                <button className="btn-cancel" onClick={()=>setShowWA(false)}>Cancelar</button>
                <button className="btn-save-wa" onClick={()=>{setWaConfig({phone:waPhone,hour:waHour});setShowWA(false);}}>Guardar configuración</button>
              </div>
            </div>
          </div>
        )}

        {/* TOAST */}
        {toast && <div className="success-toast">{toast}</div>}

      </div>
    </>
  );
}
