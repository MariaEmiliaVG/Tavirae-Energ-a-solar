const tariffSource = "https://sidofqa.segob.gob.mx/notas/docFuente/5805862";
const demoLoads = [
  { name: "Focos LED", qty: 8, watts: 18, hours: 12 },
  { name: "Aire acondicionado", qty: 1, watts: 1200, hours: 10 },
  { name: "Proyector", qty: 1, watts: 250, hours: 3 },
  { name: "Computadora docente", qty: 1, watts: 65, hours: 3 },
  { name: "Computadoras de alumnos", qty: 20, watts: 65, hours: 3 },
  { id: "wifi", name: "Router o punto de acceso Wi-Fi", qty: 1, watts: 15, hours: 3 }
];
const loads = demoLoads.map((load) => ({ ...load }));
const panels = [
  { id: "leapton630", brand: "Leapton", model: "LP182×210M66NB630W", watts: 630, vmp: 41.46, imp: 15.20, voc: 49.95, isc: 16.05, price: 2951.27, bifacial: true, url: "https://rimeit.mx/productos/modulo-solar-bifacial-630w-132-celdas-n-type-topcon-eficiencia-233-marco-grp-doble-vidrio-20-mm-4995-vcc" },
  { id: "longi475", brand: "LONGi", model: "LR7-54HVH-475M", watts: 475, vmp: 33.16, imp: 14.33, voc: 40.18, isc: 15.03, price: 2489, bifacial: false, url: "https://www.cyberpuerta.mx/Energia/Energia-Solar/Paneles-Solares/Longi-Panel-Solar-LR754HVH475M-108-Celdas-33-16V-475W-Silicio-Monocristalino-Isc-15-03A.html" },
  { id: "longi645", brand: "LONGi", model: "LR7-72HVH-645M", watts: 645, vmp: 44.36, imp: 14.51, voc: 53.8, isc: 15.21, price: 3339, bifacial: false, url: "https://www.cyberpuerta.mx/Energia/Energia-Solar/Paneles-Solares/Longi-Panel-Solar-LR772HVH645M-144-Celdas-44-36V-645W-Silicio-Monocristalino-Isc-15-22A.html" },
  { id: "ja550", brand: "JA Solar", model: "JAM72S30-550/MR", watts: 550, vmp: 41.96, imp: 13.11, voc: 49.9, isc: 14, price: 3291, bifacial: false, url: "https://solarpoweram.com/producto/panel-solar-ja-550/" },
  { id: "jinko555", brand: "Jinko", model: "JKM555M-72HL4-V", watts: 555, vmp: 41.8, imp: 13.28, voc: 49.75, isc: 14.07, price: 3650, bifacial: false, url: "https://grupoenermex.com.mx/tienda.php?cat=paneles" },
  { id: "longi550", brand: "LONGi", model: "LR5-72HPH-550M", watts: 550, vmp: 41.95, imp: 13.12, voc: 49.8, isc: 13.98, price: 3732.30, bifacial: false, url: "https://hidrogreen.com.mx/producto/panel-solar-longi-550w-mono-perc-half-cell/" },
  { id: "jinko580", brand: "Jinko", model: "JKM580N-72HL4-V", watts: 580, vmp: 42.37, imp: 13.69, voc: 51.02, isc: 14.47, price: 4500, bifacial: false, url: "https://grupoenermex.com.mx/tienda.php?cat=paneles" },
  { id: "trina550", brand: "Trina Solar", model: "Vertex TSM-DE19R.08 · 550 W", watts: 550, vmp: null, imp: null, voc: null, isc: null, price: 3820, bifacial: false, url: "https://grupoenermex.com.mx/tienda.php?cat=paneles" }
];
const inverters = [
  { id: "hys38", brand: "Hoymiles", model: "HYS-3.8LV-USG1", kw: 3.84, backupKw: 3.84, batteryA: 80, pvMax: 5.76, mppt: 2, mpptA: 16, batteryV: "40–60 V", price: 37825.49, url: "https://shop.efienergy.mx/producto/inversor-hibrido-interactivo-3-8-kw-220-vca-on-grid-off-grid-ups-carga-mppt-compatible-con-baterias-pytes/" },
  { id: "hys60", brand: "Hoymiles", model: "HYS-6.0LV-USG1", kw: 6, backupKw: 4.8, batteryA: 100, pvMax: 9, mppt: 2, mpptA: 16, batteryV: "40–60 V", price: 50936.11, url: "https://shop.efienergy.mx/tienda/?marca=hoymiles,epcom-power-line-by-ritar,sol-ark" }
];
const batteries = [
  { id: "pytesv5", brand: "Pytes", model: "V5BATTERY", kwh: 5.12, volts: 51.2, dod: 0.9, dischargeA: 75, operatingV: [47.5, 57.6], price: 20190.61, compatible: ["hys38", "hys60"], url: "https://gruporeysa.com.mx/producto/pytes-v5battery/" },
  { id: "ebox", brand: "Pytes", model: "EBOX48100R", kwh: 5.12, volts: 51.2, dod: 0.9, dischargeA: 50, operatingV: [47.5, 57.6], price: 25964.63, compatible: ["hys38", "hys60"], url: "https://techstore.mx/producto/230476-pytes-ebox48100r-bateria-de-litio-hierro-fosfato-5-12-kwh-51-2" },
  { id: "epcom", brand: "EPCOM / Ritar", model: "RES20010K", kwh: 10.24, volts: 51.2, dod: 0.8, dischargeA: 200, operatingV: [44.8, 57.6], price: 42224.24, compatible: [], url: "https://gammakit.com.mx/producto?id=219713" }
];
const catalogDate = "4 dic. 2026";
const providers = {
  leapton630: "RimeIT", longi475: "Cyberpuerta", longi645: "Cyberpuerta",
  ja550: "SolarPowerAmerica", jinko555: "Grupo Enermex", longi550: "Hidro Green",
  jinko580: "Grupo Enermex", trina550: "Grupo Enermex",
  hys38: "Efi-Energy", hys60: "Efi-Energy",
  pytesv5: "Grupo Reysa", ebox: "TechStore México", epcom: "GammaKit"
};

const $ = (selector) => document.querySelector(selector);
const brandLogo = $(".brand img");
const money = (value, digits = 0) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
const decimal = (value, digits = 2) => new Intl.NumberFormat("es-MX", { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);
const byId = (items, id) => items.find((item) => item.id === id);
const loadEnergy = (load) => load.qty * load.watts * load.hours / 1000;
const systemYield = 0.8;

function boundedInput(input, whole = false) {
  const value = Number(input.value);
  const minimum = Number(input.min);
  const maximum = input.max === "" ? Infinity : Number(input.max);
  return Math.min(maximum, Math.max(minimum, whole ? Math.round(value) : value));
}

function fillSelect(select, items, label) {
  select.innerHTML = items.map((item) => `<option value="${item.id}">${item.brand} · ${item.model} · ${money(item.price)}</option>`).join("");
  select.setAttribute("aria-label", label);
}

function renderLoads() {
  $("#loadsBody").innerHTML = loads.map((load, index) => `<tr><td>${load.name}</td><td><input type="number" min="0" step="1" value="${load.qty}" data-load="${index}" data-field="qty" aria-label="Cantidad de ${load.name}"></td><td><input type="number" min="0" step="1" value="${load.watts}" data-load="${index}" data-field="watts" aria-label="Potencia de ${load.name}"></td><td><input type="number" min="0" max="24" step="any" value="${load.hours}" data-load="${index}" data-field="hours" aria-label="Horas de uso de ${load.name}"></td><td data-load-energy="${index}">${decimal(loadEnergy(load))}</td></tr>`).join("");
}

function current() {
  const daily = loads.reduce((sum, load) => sum + loadEnergy(load), 0);
  const peak = loads.reduce((sum, load) => sum + load.qty * load.watts, 0) / 1000;
  const days = boundedInput($("#daysWeek"), true);
  const panel = byId(panels, $("#panelSelect").value);
  const inverter = byId(inverters, $("#inverterSelect").value);
  const battery = byId(batteries, $("#batterySelect").value);
  const panelCount = boundedInput($("#panelCount"), true);
  const batteryCount = boundedInput($("#batteryCount"), true);
  const tariff = Math.max(0, Number($("#tariff").value) || 0);
  const other = Math.max(0, Number($("#softCosts").value) || 0);
  const useBattery = $("#includeBattery").checked;
  const arrayKw = panelCount * panel.watts / 1000;
  const solarHours = boundedInput($("#solarHours"));
  const recommendedPanels = Math.ceil(daily * 1000 / (panel.watts * solarHours * systemYield));
  const dayClassGeneration = arrayKw * solarHours * systemYield;
  const annualLoad = daily * days * 52;
  const annualGeneration = dayClassGeneration * days * 52;
  const energySavings = Math.min(annualLoad, annualGeneration);
  const savings = energySavings * tariff;
  const equipment = panel.price * panelCount + inverter.price + (useBattery ? battery.price * batteryCount : 0);
  const investment = equipment + other;
  const backupLoad = loads.filter((load) => !load.name.includes("Aire acondicionado")).reduce((sum, load) => sum + load.qty * load.watts, 0) / 1000;
  const conversionEfficiency = 0.9;
  const backupHours = boundedInput($("#backupHours"));
  const requiredBattery = backupLoad * backupHours / (battery.dod * conversionEfficiency);
  const usableBattery = battery.kwh * batteryCount * battery.dod * conversionEfficiency;
  const batteryCurrent = useBattery ? backupLoad * 1000 / ((battery.operatingV?.[0] ?? battery.volts) * conversionEfficiency) : 0;
  const autonomy = useBattery && backupLoad ? usableBattery / backupLoad : 0;
  return { recommendedPanels, solarHours, energySavings, backupHours, requiredBattery, usableBattery, batteryCurrent, daily, peak, days, panel, inverter, battery, panelCount, batteryCount, tariff, other, useBattery, arrayKw, dayClassGeneration, annualLoad, annualGeneration, savings, equipment, investment, backupLoad, autonomy };
}

function setSpecs() {
  const d = current();
  $("#panelSpecs").innerHTML = `<strong>${d.panel.watts} W · ${decimal(d.panelCount * d.panel.watts / 1000)} kWp</strong><br>${d.panel.vmp ? `Vmp ${decimal(d.panel.vmp)} V · Imp ${decimal(d.panel.imp)} A<br>Voc ${decimal(d.panel.voc)} V · Isc ${decimal(d.panel.isc)} A` : "Ficha eléctrica completa pendiente de verificación"}<br>${d.panel.bifacial ? "Bifacial. La cara posterior puede elevar corriente y depende del montaje." : "Módulo monofacial"}<br><a href="${d.panel.url}" target="_blank" rel="noopener">Ver ficha/precio ↗</a>`;
  $("#inverterSpecs").innerHTML = `<strong>${d.inverter.kw.toFixed(1)} kW CA · hasta ${d.inverter.pvMax.toFixed(2)} kWp FV</strong><br>${d.inverter.mppt} MPPT · ${d.inverter.mpptA} A por MPPT<br>Batería ${d.inverter.batteryV}<br><a href="${d.inverter.url}" target="_blank" rel="noopener">Ver ficha/precio ↗</a>`;
  $("#batterySpecs").innerHTML = `<strong>${decimal(d.battery.kwh)} kWh · ${decimal(d.battery.volts, 1)} V</strong><br>${d.battery.brand} ${d.battery.model}<br>${Math.round(d.battery.dod * 100)}% descarga de cálculo<br><a href="${d.battery.url}" target="_blank" rel="noopener">Ver ficha/precio ↗</a>`;
  const engineering = engineeringDetails(d);
  $("#engineeringResults").innerHTML = engineering.html;
  $("#compatibility").className = `compatibility${engineering.issues.length ? " warn" : ""}`;
  $("#compatibility").textContent = engineering.status;
}

const inverterManual = "https://www.solar-electric.com/lib/wind-sun/HYS_HAS-3.8-11.5-LV-USG1-Series_User-Manual.pdf#page=51";
const batteryList = "https://www.hoymiles.com/uploadfile/1/202507/abe7d0851d.pdf#page=13";

function engineeringDetails(d) {
  const layout = $("#pvLayout").value;
  const parallel = layout === "parallel";
  const split = layout === "split" && d.panelCount > 1;
  const groups = split
    ? [[Math.ceil(d.panelCount / 2), 1], [Math.floor(d.panelCount / 2), 1]]
    : [[parallel ? Math.floor(d.panelCount / 2) : d.panelCount, parallel ? 2 : 1]];
  const { vmp, voc, imp, isc } = d.panel;
  const issues = [];
  if (!vmp) issues.push("Faltan valores de ficha para verificar este módulo.");
  if (parallel) {
    if (d.panelCount % 2 !== 0 || d.panelCount < 2) issues.push("Dos cadenas en paralelo requieren una cantidad par de paneles, con al menos uno por cadena.");
    issues.push("El inversor admite una cadena por MPPT. Usa las dos entradas independientes para dos cadenas.");
  }
  if (d.arrayKw > d.inverter.pvMax) issues.push("El arreglo supera la potencia FV máxima recomendada.");
  if (d.peak > d.inverter.kw) issues.push("La demanda simultánea supera la potencia CA nominal del inversor.");
  const acCurrent = d.peak * 1000 / 240;
  const rows = groups.map(([series, strings], index) => {
    const name = `MPPT ${index + 1}`;
    if (!vmp) return `<li><b>${name}</b> · ${series} en serie × ${strings} cadena(s). Voltaje y corriente pendientes de ficha.</li>`;
    const operatingV = series * vmp;
    const coldVoc = series * voc * 1.075;
    const operatingA = strings * imp;
    const shortA = strings * isc;
    if (operatingV < 125 || operatingV > 500) issues.push(`${name}: Vmp fuera de 125–500 V.`);
    if (series * voc < 150) issues.push(`${name}: Voc de referencia inferior a 150 V de arranque.`);
    if (coldVoc >= 550) issues.push(`${name}: Voc estimado en frío alcanza o supera 550 V.`);
    if (operatingA > d.inverter.mpptA) issues.push(`${name}: Imp supera 16 A.`);
    if (shortA > 20) issues.push(`${name}: Isc supera 20 A.`);
    if (d.panel.bifacial && operatingA * 1.1 > d.inverter.mpptA) issues.push(`${name}: con +10 % de corriente bifacial, podría haber recorte sobre 16 A.`);
    if (d.panel.bifacial && shortA * 1.1 > 20) issues.push(`${name}: Isc con +10 % bifacial supera 20 A.`);
    return `<li><b>${name}</b> · ${series} en serie × ${strings} cadena(s) · ${decimal(operatingV)} Vmp · ${decimal(series * voc)} Voc STC · ${decimal(coldVoc)} Voc en frío · ${decimal(operatingA)} A Imp · ${decimal(shortA)} A Isc · ${decimal(series * strings * d.panel.watts / 1000)} kWp</li>`;
  });
  let batterySummary = "Banco desactivado. Activa el almacenamiento para evaluar la autonomía.";
  if (d.useBattery) {
    const { battery, batteryCount, inverter } = d;
    const nominal = battery.kwh * batteryCount;
    const ah = nominal * 1000 / battery.volts;
    const recommended = Math.ceil(d.requiredBattery / battery.kwh);
    batterySummary = `1 en serie × ${batteryCount} en paralelo · ${decimal(battery.volts, 1)} V · ${decimal(ah, 0)} Ah · ${decimal(nominal)} kWh nominales · ${decimal(d.usableBattery)} kWh útiles en CA. Para ${decimal(d.backupHours, 1)} h a ${decimal(d.backupLoad)} kW se requieren ${decimal(d.requiredBattery)} kWh nominales (${recommended} unidad(es)). Corriente estimada de respaldo: ${decimal(d.batteryCurrent)} A CC · límite del inversor: ${inverter.batteryA} A.`;
    if (d.backupLoad > inverter.backupKw || d.batteryCurrent > inverter.batteryA) issues.push("La carga de respaldo excede un límite de descarga del inversor.");
    if (!battery.compatible.includes(inverter.id)) issues.push("Comunicación BMS no confirmada para esta combinación.");
    if (!battery.operatingV) issues.push("Falta confirmar el rango de voltaje y la corriente de descarga del banco.");
    if (battery.operatingV && (battery.operatingV[0] < 40 || battery.operatingV[1] > 60)) issues.push("Rango de voltaje de la batería fuera de 40–60 V.");
    if (battery.dischargeA && d.batteryCurrent > battery.dischargeA * batteryCount) issues.push("La corriente de respaldo supera la referencia de descarga del banco.");
    if (d.autonomy < d.backupHours) issues.push("El banco seleccionado queda por debajo de la autonomía objetivo.");
    if (batteryCount > 3) issues.push("Para más de tres baterías, confirmar el cableado, el agrupamiento y el control BMS del fabricante.");
  }
  const status = issues.length ? issues.join(" ") : "Dentro de los límites comparados para este escenario preliminar.";
  const html = `<h4>Arreglo fotovoltaico · ${decimal(d.arrayKw)} kWp</h4>
    <p>Mínimo energético: <b>${d.recommendedPanels} panel(es)</b> a ${decimal(d.solarHours, 1)} horas solares pico y 80 % de rendimiento. El mínimo energético puede requerir ajuste por compatibilidad.</p>
    <ul>${rows.join("")}</ul>
    <p>En serie se suman voltajes. En paralelo se suman corrientes dentro de una misma entrada. Las entradas MPPT independientes se verifican por separado. Voc en frío estimado a 0 °C con −0.30 %/°C como supuesto.</p>
    <h4>Verificación del inversor</h4>
    <p>Entrada por MPPT: 125–500 V de operación, arranque a 150 V, Voc máximo de 550 V, 16 A de operación y 20 A de cortocircuito. Salida estimada a 240 V y FP = 1: ${decimal(acCurrent)} A para ${decimal(d.peak)} kW. Capacidad nominal: ${decimal(d.inverter.kw)} kW, equivalente a ${decimal(d.inverter.kw * 1000 / 240)} A. Verificar tensión del servicio y picos de arranque en sitio.</p>
    <h4>Banco de baterías</h4><p>${batterySummary}</p>
    <p><a href="${inverterManual}" target="_blank" rel="noopener">Ficha del inversor</a> · <a href="${batteryList}" target="_blank" rel="noopener">Compatibilidad de baterías</a></p>`;
  return { html, issues, status };
}

function catalogEntry(item, specs) {
  const note = item.id === "ja550" ? " · precio de contado con código" : "";
  return `<b>${item.brand} · ${item.model}</b><p>${specs}</p><p>${money(item.price, 2)} MXN por unidad${note} · ${providers[item.id]} · Consulta ${catalogDate}</p><a href="${item.url}" target="_blank" rel="noopener">Referencia del proveedor ↗</a>`;
}

function catalogCards(items) {
  return items.map((item) => {
    let specs;
    if (item.watts) specs = item.vmp
      ? `${item.watts} W · Vmp ${item.vmp} V · Voc ${item.voc} V · Imp ${item.imp} A · Isc ${item.isc} A`
      : `${item.watts} W según proveedor · valores de la variante exacta pendientes de ficha`;
    else if (item.kw) specs = `${item.kw} kW CA · ${item.pvMax} kWp FV · ${item.mppt} MPPT de ${item.mpptA} A · batería ${item.batteryV}`;
    else specs = `${item.kwh} kWh · ${item.volts} V · ${decimal(item.kwh * 1000 / item.volts, 0)} Ah · descarga usada en el cálculo ${Math.round(item.dod * 100)} %`;
    return `<article class="source-card">${catalogEntry(item, specs)}</article>`;
  }).join("");
}

function renderCatalog() {
  $("#sourcesList").innerHTML = catalogCards([...panels, ...inverters, ...batteries]) +
    `<article class="source-card"><b>Tarifa PDBT · División Noroeste · nov. 2026</b><p>3.2539 MXN/kWh. Cargo fijo e IVA excluidos del ahorro de referencia.</p><a href="${tariffSource}" target="_blank" rel="noopener">Ver DOF ↗</a></article>`;
}

const reportAuthor = {
  name: "Maria Emilia Valdez Garcia",
  matricula: "A01742717"
};

function reportChart(title, entries, format) {
  const maximum = Math.max(1, ...entries.map((entry) => entry[1]));
  const rows = entries.map(([label, value], index) => `
    <div class="bar-row">
      <span>${label}</span>
      <div class="bar-track" aria-hidden="true"><div class="bar-fill ${index % 2 ? "alt" : ""}" style="width:${value / maximum * 100}%"></div></div>
      <b>${format(value)}</b>
    </div>`).join("");
  return `<figure class="report-chart"><figcaption>${title}</figcaption>${rows}</figure>`;
}

function renderReport() {
  const d = current();
  const engineering = engineeringDetails(d);
  const coveredPct = d.annualLoad ? d.annualGeneration / d.annualLoad * 100 : 0;
  const payback = d.savings > 0 ? d.investment / d.savings : Infinity;
  const paybackLabel = Number.isFinite(payback) ? `${decimal(payback, 1)} años` : "Sin recuperación calculable";
  const date = new Intl.DateTimeFormat("es-MX", { dateStyle: "long" }).format(new Date());
  const costs = [
    ["Módulos solares", d.panelCount, d.panel.price],
    ["Inversor", 1, d.inverter.price],
    ...(d.useBattery ? [["Baterías", d.batteryCount, d.battery.price]] : []),
    ["Montaje, protecciones e instalación estimados", 1, d.other]
  ];
  const inventoryRows = loads.map((load) => `<tr><th scope="row">${load.name}</th>
    <td>${load.qty}</td><td>${decimal(load.watts, 1)}</td><td>${decimal(load.hours, 1)}</td><td>${decimal(loadEnergy(load), 3)}</td></tr>`).join("");
  const costRows = costs.map(([description, quantity, price]) => `<tr><th scope="row">${description}</th>
    <td>${quantity}</td><td>${money(price, 2)}</td><td>${money(quantity * price, 2)}</td></tr>`).join("");
  const batterySummary = d.useBattery
    ? `El banco seleccionado ofrece ${decimal(d.autonomy)} h de respaldo estimado para ${decimal(d.backupLoad)} kW. El aire acondicionado queda fuera del respaldo.`
    : "El escenario opera sin banco de baterías.";
  const panelSpecs = d.panel.vmp
    ? `${decimal(d.panel.vmp)} V de operación, ${decimal(d.panel.imp)} A de operación, Voc ${decimal(d.panel.voc)} V e Isc ${decimal(d.panel.isc)} A.`
    : "Ficha eléctrica de la variante pendiente de confirmación.";
  const energyChart = reportChart("Energía anual durante el calendario de clases", [
    ["Consumo del aula", d.annualLoad], ["Producción solar estimada", d.annualGeneration],
    ["Energía de red evitada", d.energySavings]
  ], (value) => `${decimal(value, 0)} kWh`);
  const costChart = reportChart("Distribución de la inversión", costs.map(([label, quantity, unit]) =>
    [label === "Montaje, protecciones e instalación estimados" ? "Instalación estimada" : label, quantity * unit]), (value) => money(value));
  const selected = [d.panel, d.inverter, ...(d.useBattery ? [d.battery] : [])];
  const references = selected.map((item) => `<li><a href="${item.url}">${item.brand} ${item.model} · ${providers[item.id]}</a>
    · ${money(item.price, 2)} MXN por unidad · consulta ${catalogDate}</li>`).join("");
  $("#proposalPreview").innerHTML = `
    <section class="report-page" aria-labelledby="reportTitle">
      <header class="report-cover">
        <div>
          <span class="eyebrow">TAVIRAE ENERGÍA SOLAR · PROPUESTA PRELIMINAR</span>
          <h3 id="reportTitle">Solución fotovoltaica para aula escolar</h3>
          <p>Culiacán, Sinaloa · Caso académico simulado · ${date}</p>
        </div>
        <img class="report-logo" src="${brandLogo.getAttribute("src")}" alt="${brandLogo.alt}">
      </header>
      <div class="report-content">
        <dl class="report-credits"><div><dt>Responsable del desarrollo</dt><dd>${reportAuthor.name}</dd></div><div><dt>Matrícula</dt><dd>${reportAuthor.matricula}</dd></div></dl>
        <section class="report-block">
          <h4>Resumen ejecutivo</h4>
          <p>Se evalúa un sistema de ${d.panelCount} paneles de ${d.panel.watts} W para reducir la electricidad comprada por el aula. El caso estima ${decimal(d.energySavings, 0)} kWh de red evitados al año durante el calendario simulado. ${batterySummary}</p>
          <div class="report-grid">
            <div class="report-metric"><span>Potencia solar instalada</span><b>${decimal(d.arrayKw)} kWp</b></div>
            <div class="report-metric"><span>Inversión inicial</span><b>${money(d.investment, 2)}</b></div>
            <div class="report-metric"><span>Ahorro anual estimado</span><b>${money(d.savings, 2)}</b></div>
            <div class="report-metric"><span>Recuperación simple</span><b>${paybackLabel}</b></div>
          </div>
        </section>
        <section class="report-block">
          <h4>Consumo eléctrico del aula</h4>
          <p>El aula opera ${d.days} día(s) por semana. Su demanda simultánea es de ${decimal(d.peak, 3)} kW y su consumo anual estimado es de ${decimal(d.annualLoad, 0)} kWh, con 52 semanas de operación modeladas.</p>
          <table class="report-table">
            <thead><tr><th scope="col">Equipo</th><th scope="col">Unidades</th><th scope="col">W por unidad</th><th scope="col">h/día</th><th scope="col">kWh/día</th></tr></thead>
            <tbody>${inventoryRows}</tbody>
            <tfoot><tr><th scope="row" colspan="4">Consumo diario total</th><td>${decimal(d.daily, 3)}</td></tr></tfoot>
          </table>
        </section>
        ${energyChart}
      </div>
    </section>
    <section class="report-page report-content" aria-labelledby="reportSolution">
      <h3 id="reportSolution">Sistema y presupuesto</h3>
      <section class="report-block">
        <h4>Sistema fotovoltaico evaluado</h4>
        <p>Los paneles generan electricidad y el inversor la convierte para alimentar el aula. Con ${decimal(d.solarHours, 1)} horas solares pico y 80 % de rendimiento global, la producción se estima en ${decimal(d.dayClassGeneration)} kWh por día de clases. El cálculo energético recomienda al menos ${d.recommendedPanels} panel(es) bajo estos supuestos. La configuración y la revisión eléctrica de la selección están en el anexo.</p>
        <ul>
          <li><b>Paneles.</b> ${d.panelCount} × ${d.panel.brand} ${d.panel.model}, ${d.panel.watts} W por unidad. ${panelSpecs}</li>
          <li><b>Inversor.</b> ${d.inverter.brand} ${d.inverter.model}, ${d.inverter.kw} kW CA, ${d.inverter.mppt} entradas de seguimiento solar de ${d.inverter.mpptA} A por entrada.</li>
          ${d.useBattery ? `<li><b>Almacenamiento.</b> ${d.batteryCount} × ${d.battery.brand} ${d.battery.model}, ${decimal(d.battery.kwh)} kWh por unidad y ${decimal(d.battery.volts, 1)} V nominales. Capacidad útil estimada en CA: ${decimal(d.usableBattery)} kWh.</li>` : ""}
        </ul>
      </section>
      <section class="report-block">
        <h4>Presupuesto preliminar en MXN</h4>
        <table class="report-table">
          <thead><tr><th scope="col">Concepto</th><th scope="col">Cantidad</th><th scope="col">Precio unitario</th><th scope="col">Subtotal</th></tr></thead>
          <tbody>${costRows}</tbody>
          <tfoot><tr><th scope="row" colspan="3">Inversión total estimada</th><td>${money(d.investment, 2)}</td></tr></tfoot>
        </table>
        ${costChart}
      </section>
      <section class="report-block">
        <h4>Ahorro y recuperación</h4>
        <p>La energía evitada se estima como el menor valor entre consumo y producción solar anual en días de clase. Al multiplicarla por la tarifa de ${decimal(d.tariff, 4)} MXN/kWh antes de IVA, el ahorro energético equivale a ${money(d.savings, 2)} al año. La recuperación simple divide la inversión entre ese ahorro anual.</p>
      </section>
    </section>
    <section class="report-page report-content" aria-labelledby="reportAnnex">
      <h3 id="reportAnnex">Anexo técnico y fuentes</h3>
      <section class="report-block report-assumptions">
        <h4>Supuestos y límites</h4>
        <ul>
          <li>Inventario y horarios simulados. Para una cotización en sitio, confirmar cargas, recibo, días de operación, espacio, sombras y arranque del aire acondicionado.</li>
          <li>El ahorro supone que la energía calculada puede aprovecharse dentro del calendario escolar. El modelo usa totales diarios y omite perfiles horarios, excedentes vendidos, cargos fijos e IVA sobre la energía.</li>
          <li>Los precios son referencias comerciales y el costo de instalación es editable. La recuperación simple excluye mantenimiento, degradación, inflación y financiamiento.</li>
          <li>La revisión eléctrica es preliminar. La instalación requiere validar las condiciones del sitio, protecciones, fichas vigentes y requisitos de interconexión.</li>
        </ul>
      </section>
      <section class="report-block engineering-results">${engineering.html}
        <p><b>Resultado de la revisión:</b> ${engineering.status}</p>
      </section>
      <section class="report-block">
        <h4>Referencias comerciales y de tarifa</h4>
        <ul>${references}<li><a href="${tariffSource}">DOF · Tarifa PDBT de referencia, División Noroeste, noviembre de 2026</a></li></ul>
      </section>
    </section>`;
  $("#statDaily").innerHTML = `${decimal(d.daily)} <small>kWh</small>`;
  $("#statPower").innerHTML = `${decimal(d.peak)} <small>kW</small>`;
  $("#statArray").innerHTML = `${decimal(d.arrayKw)} <small>kWp</small>`;
  $("#statBackup").innerHTML = d.useBattery ? `${decimal(d.autonomy, 1)} <small>h</small>` : `— <small>h</small>`;
  $("#heroGeneration").innerHTML = `${decimal(d.dayClassGeneration)} <small>kWh/día</small>`;
  $("#loadTotal").textContent = `${decimal(d.daily)} kWh`;
  $("#weekTotal").textContent = `${decimal(d.daily * d.days)} kWh`;
  $("#investment").textContent = money(d.investment);
  $("#investmentBreakdown").textContent = `${money(d.equipment)} en equipos + ${money(d.other)} en costos estimados`;
  $("#generationValue").textContent = `${decimal(d.dayClassGeneration)} kWh/día clase`;
  $("#energySavings").textContent = `${decimal(d.energySavings, 0)} kWh/año`;
  $("#savingsValue").textContent = `${money(d.savings)} / año`;
  $("#paybackValue").textContent = Number.isFinite(payback) ? `${decimal(payback, 1)} años` : "—";
  $("#autonomyValue").textContent = d.useBattery ? `${decimal(d.autonomy, 1)} h` : "Sin respaldo";
  $("#coverageLabel").textContent = `${Math.round(coveredPct)}%`;
  $("#coverageBar").style.width = `${Math.min(100, coveredPct)}%`;

}

function update() {
  setSpecs();
  renderReport();
}

fillSelect($("#panelSelect"), panels, "Selecciona un panel solar");
fillSelect($("#inverterSelect"), inverters, "Selecciona un inversor");
fillSelect($("#batterySelect"), batteries, "Selecciona una batería");
$("#panelSelect").value = "leapton630";
$("#inverterSelect").value = "hys38";
$("#batterySelect").value = "pytesv5";
renderLoads();
renderCatalog();

document.addEventListener("input", (event) => {
  const input = event.target;
  if (input.type !== "number" || input.value === "") return;
  if (input.dataset.load !== undefined) {
    const { load: index, field } = input.dataset;
    const load = loads[Number(index)];
    load[field] = boundedInput(input, field === "qty");
    $(`[data-load-energy="${index}"]`).textContent = decimal(loadEnergy(load));
  }
  update();
});

document.addEventListener("change", (event) => {
  const input = event.target;
  if (input.type === "number") {
    const whole = input.dataset.field === "qty" || ["daysWeek", "panelCount", "batteryCount"].includes(input.id);
    input.value = boundedInput(input, whole);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    return;
  }
  if (input.id === "panelSelect") {
    const count = current().recommendedPanels;
    const panelCount = $("#panelCount");
    panelCount.value = count;
    panelCount.value = boundedInput(panelCount, true);
  }
  update();
});

document.addEventListener("click", (event) => {
  const control = event.target.closest("[data-step]");
  if (!control) return;
  const input = $("#" + control.dataset.target);
  input.value = boundedInput(input, true) + Number(control.dataset.step);
  input.value = boundedInput(input, true);
  update();
});

$("#resetLoads").addEventListener("click", () => {
  loads.forEach((load, index) => Object.assign(load, demoLoads[index]));
  $("#daysWeek").value = 5;
  renderLoads();
  update();
});

async function printProposal() {
  renderReport();
  const logo = $("#proposalPreview .report-logo");
  await Promise.allSettled([logo.decode(), document.fonts.ready]);
  window.print();
}

$("#downloadReport").addEventListener("click", printProposal);
$("#downloadTop").addEventListener("click", printProposal);
$("#downloadPreview").addEventListener("click", printProposal);
update();
