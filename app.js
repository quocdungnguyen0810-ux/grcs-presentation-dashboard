import {
  PRESSURE_LEVELS,
  APP_PILLARS,
  SINGLE_COLUMN_DATA,
  GROUP_COLUMN_DATA,
  NUMERICAL_SERIES,
  SONG_LAM_CASE,
} from './data.js';

// ============================================================================
// 1. SLIDE NAVIGATION + VIEW TRANSITIONS + ACCESSIBILITY FOCUS ROUTING
// ============================================================================
const slides = Array.from(document.querySelectorAll('.slide'));
const dotsContainer = document.getElementById('progressDots');
const counterEl = document.getElementById('slideCounter');
const headerSectionEl = document.getElementById('headerSection');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const overviewDialog = document.getElementById('overviewDialog');
const overviewGrid = document.getElementById('overviewGrid');

let currentIndex = 0;

function renderDotsAndOverview() {
  dotsContainer.innerHTML = '';
  overviewGrid.innerHTML = '';
  slides.forEach((slide, idx) => {
    const title = slide.dataset.title || `Slide ${idx + 1}`;
    const dot = document.createElement('button');
    dot.className = `dot-btn ${idx === currentIndex ? 'active' : ''}`;
    dot.title = `${idx + 1}. ${title}`;
    dot.addEventListener('click', () => goToSlide(idx));
    dotsContainer.appendChild(dot);

    const item = document.createElement('button');
    item.className = `overview-item ${idx === currentIndex ? 'active' : ''}`;
    item.innerHTML = `<div style="font-size:10px;color:var(--utc-gold);font-family:var(--font-mono)">SLIDE ${idx + 1}</div><div style="font-size:12px;font-weight:700;margin-top:4px">${title}</div>`;
    item.addEventListener('click', () => {
      overviewDialog.close();
      goToSlide(idx);
    });
    overviewGrid.appendChild(item);
  });
}

function updateSlideDOM(nextIndex) {
  slides[currentIndex].classList.remove('active');
  currentIndex = nextIndex;
  slides[currentIndex].classList.add('active');

  const title = slides[currentIndex].dataset.title || '';
  counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;
  headerSectionEl.textContent = `${currentIndex + 1} / ${slides.length} · ${title}`;
  btnPrev.disabled = currentIndex === 0;
  btnNext.disabled = currentIndex === slides.length - 1;

  Array.from(dotsContainer.children).forEach((d, i) => d.classList.toggle('active', i === currentIndex));
  Array.from(overviewGrid.children).forEach((d, i) => d.classList.toggle('active', i === currentIndex));
}

function goToSlide(nextIndex) {
  if (nextIndex < 0 || nextIndex >= slides.length || nextIndex === currentIndex) return;
  if (!document.startViewTransition) {
    updateSlideDOM(nextIndex);
    slides[currentIndex].focus({ preventScroll: true });
    return;
  }
  const transition = document.startViewTransition(() => updateSlideDOM(nextIndex));
  transition.finished.finally(() => {
    slides[currentIndex].focus({ preventScroll: true });
  });
}

btnPrev.addEventListener('click', () => goToSlide(currentIndex - 1));
btnNext.addEventListener('click', () => goToSlide(currentIndex + 1));
document.getElementById('btnOverview').addEventListener('click', () => overviewDialog.showModal());
document.getElementById('btnCloseOverview').addEventListener('click', () => overviewDialog.close());
document.getElementById('btnFullscreen').addEventListener('click', () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
});

document.querySelectorAll('[data-jump]').forEach((btn) => {
  btn.addEventListener('click', () => goToSlide(Number(btn.dataset.jump)));
});

document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
    e.preventDefault();
    goToSlide(currentIndex + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    goToSlide(currentIndex - 1);
  } else if (e.key.toLowerCase() === 'g') {
    if (overviewDialog.open) overviewDialog.close();
    else overviewDialog.showModal();
  } else if (e.key.toLowerCase() === 'f') {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  }
});

// ============================================================================
// 2. SLIDE 2: GRCS-APP PILLAR EXPLORER
// ============================================================================
const pillarDetailBox = document.getElementById('pillarDetailBox');
function renderPillar(pillarId) {
  const pillar = APP_PILLARS.find((p) => p.id === pillarId) || APP_PILLARS[0];
  pillarDetailBox.innerHTML = pillar.tabs
    .map(
      (t, i) => `
      <div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-left:5px solid ${pillar.color};border-radius:8px;padding:10px 14px;">
        <div style="font-size:0.95rem;font-weight:800;color:#002060;">${i + 1}. ${t.title}</div>
        <div style="font-size:0.86rem;color:#334155;margin-top:2px;">${t.desc}</div>
      </div>`
    )
    .join('');
}

document.querySelectorAll('#pillarSelector .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#pillarSelector .seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderPillar(btn.dataset.pillar);
  });
});

// ============================================================================
// 3. SLIDE 3: EXPERIMENT IMAGE SWITCHER
// ============================================================================
const expImg = document.getElementById('expImagePreview');
const imgCaption = document.getElementById('imgCaption');
document.querySelectorAll('#imgSwitchGroup .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#imgSwitchGroup .seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    if (btn.dataset.img === 'setup') {
      expImg.src = './assets/experiment_setup.png';
      imgCaption.textContent = 'Cấu tạo Hệ khung gia tải, Thùng thí nghiệm & Cảm biến đo';
    } else {
      expImg.src = './assets/model_construction.png';
      imgCaption.textContent = 'Quy trình chế tạo đất yếu, trụ VLHR & lắp đặt lưới ĐKT (1:20)';
    }
  });
});

// ============================================================================
// 4. SLIDE 4: DYNAMIC MECHANISM SIMULATOR (MANUAL PLAY, LOADING ONLY 18->120)
// ============================================================================
const mechSvg = document.getElementById('mechSvg');
const simSlider = document.getElementById('simLoadSlider');
const btnSimPlay = document.getElementById('btnSimPlay');
const btnSimReset = document.getElementById('btnSimReset');
let simLoad = 18;
let simGridOn = true;
let simPlaying = false;

const fmt = (val, dec = 2) => Number(val).toFixed(dec).replace('.', ',');

function interpGroup(arr, p) {
  const lvls = PRESSURE_LEVELS;
  if (p <= lvls[0]) return arr[0];
  if (p >= lvls[lvls.length - 1]) return arr[arr.length - 1];
  for (let i = 0; i < lvls.length - 1; i++) {
    if (p >= lvls[i] && p <= lvls[i + 1]) {
      const t = (p - lvls[i]) / (lvls[i + 1] - lvls[i]);
      return arr[i] + t * (arr[i + 1] - arr[i]);
    }
  }
  return arr[0];
}

function updateMechanismSim() {
  const g = GROUP_COLUMN_DATA.sD_25;
  const sigmaC = interpGroup(g.sigmaC, simLoad) * (simGridOn ? 1 : 0.86);
  const sigmaS = interpGroup(g.sigmaS, simLoad) * (simGridOn ? 1 : 1.14);
  const nVal = sigmaC / sigmaS;
  const settle = interpGroup(g.settlement, simLoad) * (simGridOn ? 1 : 1.28);
  const strain = simGridOn ? interpGroup(g.strain, simLoad) : 0;

  document.getElementById('simLoadVal').textContent = `${Math.round(simLoad)} kPa`;
  document.getElementById('simLoadBadge').textContent = `p = ${Math.round(simLoad)} kPa`;
  document.getElementById('simSigmaC').textContent = `${fmt(sigmaC, 1)} kPa`;
  document.getElementById('simSigmaS').textContent = `${fmt(sigmaS, 1)} kPa`;
  document.getElementById('simN').textContent = fmt(nVal, 2);
  document.getElementById('simSettle').textContent = `${fmt(settle, 2)} mm · ${fmt(strain, 2)}%`;

  const ratio = (simLoad - 18) / (120 - 18); // 0..1
  const arrowLen = 14 + ratio * 18;
  const deflect = (simGridOn ? 5 : 10) + ratio * (simGridOn ? 11 : 18);
  const bulge = (simGridOn ? 3 : 7) + ratio * (simGridOn ? 9 : 17);

  mechSvg.innerHTML = `
    <defs>
      <linearGradient id="mSoil" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#dbeafe"/><stop offset="100%" stop-color="#bfdbfe"/>
      </linearGradient>
    </defs>
    <!-- Load arrows -->
    ${[110, 175, 240, 305, 370, 435].map((x) => `
      <line x1="${x}" y1="${34 - arrowLen}" x2="${x}" y2="42" stroke="#b01e2e" stroke-width="2.8"/>
      <polygon points="${x-5},38 ${x+5},38 ${x},47" fill="#b01e2e"/>
    `).join('')}
    <text x="280" y="15" text-anchor="middle" fill="#b01e2e" font-size="12.5" font-weight="800" font-family="JetBrains Mono">
      Tải trọng p = ${Math.round(simLoad)} kPa · Độ lún S = ${fmt(settle, 2)} mm
    </text>

    <!-- Sand cushion -->
    <rect x="60" y="50" width="440" height="52" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <!-- Soil Arching Curves -->
    <path d="M 160 ${102 + deflect*0.3} Q 220 ${60 - ratio*8} 280 ${102 + deflect*0.6}" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3"/>
    <path d="M 280 ${102 + deflect*0.6} Q 340 ${60 - ratio*8} 400 ${102 + deflect*0.3}" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3"/>
    <text x="280" y="70" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="700">Hiệu ứng vòm truyền tải → đỉnh trụ</text>

    <!-- Soft soil -->
    <rect x="60" y="102" width="440" height="190" fill="url(#mSoil)" stroke="#64748b"/>

    <!-- Left & Right Bulging Columns -->
    <path d="M 140 102 L 184 102 C ${184 + bulge} 145, ${184 + bulge} 185, 184 220 L 184 292 L 140 292 L 140 220 C ${140 - bulge} 185, ${140 - bulge} 145, 140 102 Z"
          fill="#64748b" stroke="#334155" stroke-width="1.5"/>
    <path d="M 376 102 L 420 102 C ${420 + bulge} 145, ${420 + bulge} 185, 420 220 L 420 292 L 376 292 L 376 220 C ${376 - bulge} 185, ${376 - bulge} 145, 376 102 Z"
          fill="#64748b" stroke="#334155" stroke-width="1.5"/>

    <!-- Bulge Zone Callout -->
    <line x1="${184 + bulge + 4}" y1="165" x2="225" y2="165" stroke="#b01e2e" stroke-width="1.5" stroke-dasharray="3 2"/>
    <text x="280" y="168" text-anchor="middle" fill="#b01e2e" font-size="11.5" font-weight="800">
      Phình nở (2,5D–4D): ${simGridOn ? 'Được lưới kiềm chế' : 'Phình mạnh (Không lưới)'}
    </text>

    <!-- Geogrid Membrane -->
    ${simGridOn ? `
      <path d="M 60 102 L 140 102 Q 280 ${102 + deflect*2.1} 420 102 L 500 102"
            fill="none" stroke="#059669" stroke-width="5" stroke-dasharray="9 3"/>
      <text x="280" y="${126 + deflect}" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="800" font-family="JetBrains Mono">
        Lưới ĐKT (ε = ${fmt(strain, 2)}%)
      </text>
    ` : `
      <text x="280" y="122" text-anchor="middle" fill="#475569" font-size="11.5" font-weight="600">(Không có lưới ĐKT)</text>
    `}

    <!-- Stress distribution bars -->
    <text x="162" y="275" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800" font-family="JetBrains Mono">σ<tspan dy="3" font-size="8.5">c</tspan><tspan dy="-3">=${Math.round(sigmaC)}</tspan></text>
    <text x="280" y="275" text-anchor="middle" fill="#002060" font-size="11.5" font-weight="800" font-family="JetBrains Mono">σ<tspan dy="3" font-size="8.5">s</tspan><tspan dy="-3">=${Math.round(sigmaS)} kPa (n=${fmt(nVal, 2)})</tspan></text>
    <text x="398" y="275" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="800" font-family="JetBrains Mono">σ<tspan dy="3" font-size="8.5">c</tspan><tspan dy="-3">=${Math.round(sigmaC)}</tspan></text>

    <!-- Base sand -->
    <rect x="60" y="292" width="440" height="32" fill="#fde68a" stroke="#b45309"/>
    <text x="280" y="312" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="700">Đệm cát đáy thoát nước (200 mm)</text>
  `;
}

simSlider.addEventListener('input', (e) => {
  simLoad = Number(e.target.value);
  updateMechanismSim();
});

document.querySelectorAll('#simGridToggle .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#simGridToggle .seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    simGridOn = btn.dataset.grid === 'on';
    updateMechanismSim();
  });
});

btnSimPlay.addEventListener('click', () => {
  if (!simPlaying && simLoad >= 120) {
    simLoad = 18;
    simSlider.value = '18';
    updateMechanismSim();
  }
  simPlaying = !simPlaying;
  btnSimPlay.textContent = simPlaying ? '⏸ Tạm dừng mô phỏng' : '▶ Chạy mô phỏng tăng tải';
});

btnSimReset.addEventListener('click', () => {
  simPlaying = false;
  simLoad = 18;
  simSlider.value = '18';
  btnSimPlay.textContent = '▶ Chạy mô phỏng tăng tải';
  updateMechanismSim();
});

setInterval(() => {
  if (!simPlaying || currentIndex !== 3) return;
  simLoad += 1;
  if (simLoad >= 120) {
    simLoad = 120;
    simPlaying = false;
    btnSimPlay.textContent = '▶ Chạy lại (18 → 120 kPa)';
  }
  simSlider.value = String(Math.round(simLoad));
  updateMechanismSim();
}, 240);

// ============================================================================
// 5. GENERIC SVG LINE CHART RENDERER
// ============================================================================
function renderLineChart(svgEl, { xValues, xLabel, yLabel, yMin, yMax, series, invertY = false }) {
  const W = svgEl.viewBox.baseVal.width || 520;
  const H = svgEl.viewBox.baseVal.height || 270;
  const pad = invertY
    ? { top: 44, right: 20, bottom: 18, left: 50 }
    : { top: 22, right: 20, bottom: 38, left: 48 };
  const pw = W - pad.left - pad.right;
  const ph = H - pad.top - pad.bottom;

  const xMin = xValues[0];
  const xMax = xValues[xValues.length - 1];
  const sx = (x) => pad.left + ((x - xMin) / (xMax - xMin || 1)) * pw;
  const sy = (y) => invertY
    ? pad.top + ((y - yMin) / (yMax - yMin || 1)) * ph
    : pad.top + ph - ((y - yMin) / (yMax - yMin || 1)) * ph;

  let gridHtml = '';
  for (let i = 0; i <= 4; i++) {
    const yv = yMin + (i / 4) * (yMax - yMin);
    const yp = sy(yv);
    gridHtml += `<line x1="${pad.left}" y1="${yp}" x2="${W - pad.right}" y2="${yp}" stroke="#e2e8f0" stroke-dasharray="3 3"/>`;
    gridHtml += `<text x="${pad.left - 6}" y="${yp + 4}" text-anchor="end" fill="#334155" font-size="11" font-weight="600" font-family="JetBrains Mono">${yv % 1 === 0 ? yv.toFixed(0) : fmt(yv, 1)}</text>`;
  }
  xValues.forEach((xv) => {
    const xp = sx(xv);
    const yTick = invertY ? pad.top - 7 : H - 18;
    gridHtml += `<text x="${xp}" y="${yTick}" text-anchor="middle" fill="#334155" font-size="11" font-weight="600" font-family="JetBrains Mono">${String(xv).replace('.', ',')}</text>`;
  });

  const pathsHtml = series
    .map((s) => {
      const pts = s.points.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(' ');
      const circles = s.points
        .map(([x, y]) => `<circle cx="${sx(x).toFixed(1)}" cy="${sy(y).toFixed(1)}" r="3.8" fill="${s.color}" stroke="#ffffff" stroke-width="1.4"/>`)
        .join('');
      return `<polyline fill="none" stroke="${s.color}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" points="${pts}"/>${circles}`;
    })
    .join('');

  const legendY = invertY ? H - 6 : 10;
  const legendHtml = series
    .map((s, idx) => `
      <g transform="translate(${pad.left + idx * 104}, ${legendY})">
        <line x1="0" y1="0" x2="14" y2="0" stroke="${s.color}" stroke-width="3.2"/>
        <text x="18" y="4" fill="#0f172a" font-size="10.8" font-weight="700">${s.label}</text>
      </g>
    `)
    .join('');

  const xAxisY = invertY ? pad.top : H - pad.bottom;
  const xLabelY = invertY ? 13 : H - 2;

  svgEl.innerHTML = `
    ${gridHtml}
    <line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${H - pad.bottom}" stroke="#64748b" stroke-width="1.5"/>
    <line x1="${pad.left}" y1="${xAxisY}" x2="${W - pad.right}" y2="${xAxisY}" stroke="#64748b" stroke-width="1.5"/>
    ${pathsHtml}
    ${legendHtml}
    <text x="${W / 2}" y="${xLabelY}" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">${xLabel}</text>
    <text x="14" y="${H / 2}" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700" transform="rotate(-90 14 ${H / 2})">${yLabel}</text>
  `;
}

// ============================================================================
// 6. SLIDE 5: SINGLE COLUMN CHART
// ============================================================================
function renderSingleColumn(ilKey) {
  const d = SINGLE_COLUMN_DATA[ilKey];
  document.getElementById('scQNo').textContent = `${d.noGrid.qult} kPa`;
  document.getElementById('scQYes').textContent = `${d.withGrid.qult} kPa`;
  document.getElementById('scQGain').textContent = `+${fmt(d.withGrid.deltaPct, 1)}%`;
  document.getElementById('scE50Gain').textContent = `+${fmt(d.withGrid.e50Pct, 1)}%`;
  document.getElementById('scE50Sub').textContent = `${fmt(d.noGrid.E50, d.noGrid.E50 % 1 === 0 ? 1 : 2)} → ${fmt(d.withGrid.E50, d.withGrid.E50 % 1 === 0 ? 1 : 2)} MPa`;
  document.getElementById('scChartTitle').innerHTML = `Đường cong Ứng suất – Biến dạng (σ – ε) · ${d.label}`;

  renderLineChart(document.getElementById('singleChartSvg'), {
    xValues: [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0],
    xLabel: 'Biến dạng dọc trục ε (%)',
    yLabel: 'Ứng suất σ (kPa)',
    yMin: 0,
    yMax: Math.ceil(d.withGrid.qult / 50) * 50 + 30,
    series: [
      { label: 'Có lưới ĐKT', color: '#059669', points: d.withGrid.curve },
      { label: 'Không lưới', color: '#0b5a8a', points: d.noGrid.curve },
    ],
  });
}

document.querySelectorAll('#ilSelector .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#ilSelector .seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderSingleColumn(btn.dataset.il);
  });
});

// ============================================================================
// 7. SLIDE 6: GROUP COLUMN CHARTS (SETTLEMENT & n)
// ============================================================================
function renderGroupCharts(filterKey) {
  const keys = filterKey === 'all' ? ['sD_25', 'sD_30', 'sD_35'] : [filterKey];
  const settleSeries = keys.map((k) => ({
    label: GROUP_COLUMN_DATA[k].label.split(' ')[0] + ' ' + GROUP_COLUMN_DATA[k].label.split(' ')[1] + ' ' + GROUP_COLUMN_DATA[k].label.split(' ')[2],
    color: GROUP_COLUMN_DATA[k].color,
    points: PRESSURE_LEVELS.map((p, i) => [p, GROUP_COLUMN_DATA[k].settlement[i]]),
  }));
  const nSeries = keys.map((k) => ({
    label: GROUP_COLUMN_DATA[k].label.split(' (')[0],
    color: GROUP_COLUMN_DATA[k].color,
    points: PRESSURE_LEVELS.map((p, i) => [p, GROUP_COLUMN_DATA[k].n[i]]),
  }));

  renderLineChart(document.getElementById('groupSettleSvg'), {
    xValues: PRESSURE_LEVELS,
    xLabel: 'Cấp tải trọng p (kPa)',
    yLabel: 'Độ lún S (mm) ↓',
    yMin: 0,
    yMax: 18,
    invertY: true,
    series: settleSeries,
  });
  renderLineChart(document.getElementById('groupNSvg'), {
    xValues: PRESSURE_LEVELS,
    xLabel: 'Cấp tải trọng p (kPa)',
    yLabel: 'Hệ số n = σc / σs',
    yMin: 1.5,
    yMax: 4.0,
    series: nSeries,
  });
}

document.querySelectorAll('#sdFilter .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#sdFilter .seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderGroupCharts(btn.dataset.sd);
  });
});

// ============================================================================
// 8. SLIDE 7: PLAXIS 3D NUMERICAL CHARTS
// ============================================================================
function renderNumericalChart(paramKey) {
  const d = NUMERICAL_SERIES[paramKey];
  document.getElementById('numChartTitle').innerHTML = d.title;
  document.getElementById('numNoteBox').innerHTML = d.note;
  renderLineChart(document.getElementById('numChartSvg'), {
    xValues: PRESSURE_LEVELS,
    xLabel: 'Cấp tải trọng p (kPa)',
    yLabel: 'Hệ số n (Plaxis 3D)',
    yMin: 1.5,
    yMax: 5.0,
    series: d.series.map((s) => ({
      label: s.label,
      color: s.color,
      points: PRESSURE_LEVELS.map((p, i) => [p, s.values[i]]),
    })),
  });
}

document.querySelectorAll('#numParamTabs .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#numParamTabs .seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderNumericalChart(btn.dataset.param);
  });
});

// ============================================================================
// 9. SLIDE 8: PROPOSED FORMULA CALCULATOR
// ============================================================================
let calcWithGrid = true;
function updateCalculator() {
  const cu = Number(document.getElementById('calcCu').value);
  const sD = Number(document.getElementById('calcSd').value);
  const p = Number(document.getElementById('calcP').value);

  document.getElementById('calcCuVal').textContent = `${cu} kPa`;
  document.getElementById('calcSdVal').textContent = sD.toFixed(1).replace('.', ',');
  document.getElementById('calcPVal').textContent = `${p} kPa`;

  const qult = (calcWithGrid ? 21.208 : 18.312) * cu;
  const sigmaS = (0.10 * sD + 0.594) * p;
  const sigmaC = (9 * sD + 55.82) * Math.log(p) - (25.03 * sD + 112.48);
  const n = sigmaC > 0 && sigmaS > 0 ? sigmaC / sigmaS : 0;
  const as = Math.PI / (4 * sD * sD); // square grid replacement ratio
  const beta = 1 / (1 + (n - 1) * as);

  document.getElementById('outQult').textContent = `${fmt(qult, 1)} kPa`;
  document.getElementById('outQultSub').innerHTML = calcWithGrid ? 'Có lưới ĐKT (N<sub>c</sub> = 21,208)' : 'Không lưới (N<sub>c</sub> = 18,312)';
  document.getElementById('outSigmaC').textContent = `${fmt(sigmaC, 1)} kPa`;
  document.getElementById('outSigmaS').textContent = `${fmt(sigmaS, 1)} kPa`;
  document.getElementById('outN').textContent = fmt(n, 2);
  document.getElementById('outAS').innerHTML = `a<sub>s</sub> = ${fmt(as * 100, 2)}%`;
  document.getElementById('outBeta').textContent = fmt(beta, 3);
}

['calcCu', 'calcSd', 'calcP'].forEach((id) => {
  document.getElementById(id).addEventListener('input', updateCalculator);
});
document.querySelectorAll('#calcGridToggle .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#calcGridToggle .seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    calcWithGrid = btn.dataset.g === 'yes';
    updateCalculator();
  });
});

// ============================================================================
// 10. SLIDE 9: SONG LAM CASE STUDY
// ============================================================================
function renderCaseStudy(key) {
  const c = SONG_LAM_CASE[key];
  document.getElementById('caseTitleBadge').textContent = c.label;
  document.getElementById('caseAs').textContent = `${fmt(c.as * 100, 2)}%`;
  document.getElementById('caseN').textContent = fmt(c.n120, 2);
  document.getElementById('caseBeta').textContent = fmt(c.beta, 3);
  document.getElementById('caseDiff').textContent = `${c.settlementRedPct} · < ${c.plaxisDiff}`;
}

document.querySelectorAll('#caseSdTabs .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#caseSdTabs .seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCaseStudy(btn.dataset.csd);
  });
});

// ============================================================================
// INIT ALL
// ============================================================================
renderDotsAndOverview();
renderPillar('basis');
updateMechanismSim();
renderSingleColumn('IL_078');
renderGroupCharts('all');
renderNumericalChart('Ec');
updateCalculator();
renderCaseStudy('sD_25');
