/* UniFinder Global — logica chestionarului și a recomandărilor */
(function () {
  "use strict";

  const STORE_KEY = "unifinder-state-v2";
  const STEP_LABELS = ["Profil & materii", "Note & examene", "Carieră", "Domenii", "Buget", "Țară"];
  const METHOD = { dosar: "Admitere pe dosar", examen: "Admitere prin examen", mixt: "Dosar + probă / selecție", vocational: "Probă vocațională" };
  const LANGS = { ro: "Română", en: "Engleză", "en-ro": "Engleză", de: "Germană", es: "Spaniolă", fr: "Franceză", no: "Norvegiană", sv: "Suedeză" };

  const SALARY_TARGETS = [
    { id: "none", label: "Nu e prioritatea mea", sub: "aleg în primul rând după ce îmi place" },
    { id: "5500", label: "Peste 5.500 lei", sub: "în jurul salariului mediu net pe economie" },
    { id: "7500", label: "Peste 7.500 lei", sub: "peste medie" },
    { id: "10000", label: "Peste 10.000 lei", sub: "domeniile cel mai bine plătite" }
  ];
  const WORK_WHERE = [
    { id: "ro", label: "În România" },
    { id: "study", label: "În țara în care studiez" },
    { id: "unknown", label: "Nu știu încă" }
  ];

  const BUDGETS = [
    { id: "free", max: 400, label: "Doar gratuit", sub: "Loc la buget în România sau țări fără taxe (DE, NO, SE)" },
    { id: "1500", max: 1500, label: "Până la 1.500 €/an", sub: "≈ 7.600 lei/an" },
    { id: "3000", max: 3000, label: "Până la 3.000 €/an", sub: "≈ 15.300 lei/an – include Olanda" },
    { id: "6000", max: 6000, label: "Până la 6.000 €/an", sub: "≈ 30.600 lei/an – include Medicina cu taxă" },
    { id: "max", max: Infinity, label: "Peste 6.000 €/an", sub: "Fără limită strictă" }
  ];

  const ENGLISH = [
    { id: "no", label: "Nu doresc să susțin", sub: "nici Cambridge, nici IELTS/TOEFL" },
    { id: "plan", label: "Plănuiesc să susțin", sub: "Cambridge sau IELTS, până la aplicare" },
    { id: "b2", label: "B2 First (FCE)", sub: "obținut" },
    { id: "c1", label: "C1 Advanced (CAE)", sub: "obținut" },
    { id: "c2", label: "C2 Proficiency (CPE)", sub: "obținut" },
    { id: "ielts", label: "IELTS / TOEFL", sub: "scor echivalent C1 (IELTS 6.5+ / TOEFL 90+)" }
  ];
  const SAT = [
    { id: "no", label: "Nu doresc să susțin" },
    { id: "plan", label: "Plănuiesc să susțin" },
    { id: "low", label: "Sub 1200" },
    { id: "mid", label: "1200 – 1390" },
    { id: "high", label: "1400 sau peste" }
  ];
  const GERMAN = [
    { id: "no", label: "Nu știu / nu doresc" },
    { id: "b1", label: "A2 – B1" },
    { id: "b2", label: "B2" },
    { id: "c1", label: "C1 (DSD II, Goethe C1, TestDaF)" }
  ];
  const SPANISH = [
    { id: "no", label: "Nu știu / nu doresc" },
    { id: "b1", label: "A2 – B1" },
    { id: "b2", label: "B2+ (DELE)" }
  ];
  const FRENCH = [
    { id: "no", label: "Nu știu / nu doresc" },
    { id: "b1", label: "A2 – B1" },
    { id: "b2", label: "B2+ (DELF / TCF)" }
  ];
  const NORDIC = [
    { id: "no", label: "Nu știu" },
    { id: "start", label: "Am început să învăț" },
    { id: "b2", label: "Nivel B2" }
  ];
  const OLYMP = [
    { id: "no", label: "Nu am participat" },
    { id: "jud", label: "Etapa județeană" },
    { id: "nat", label: "Etapa națională" },
    { id: "int", label: "Etapa internațională" }
  ];
  const PREP = [
    { id: "none", label: "Încă nu", sub: "nu mă pregătesc pentru un examen" },
    { id: "some", label: "Moderat", sub: "exersez singur(ă) grile / subiecte" },
    { id: "intense", label: "Intens", sub: "meditații, culegeri, simulări" }
  ];

  const defaultState = () => ({
    step: 0, profile: "", clasa: "12", subjects: [],
    en: "", gpa: "", bac: "", bacUnknown: true,
    english: "", sat: "", german: "no", spanish: "no", french: "no", nordic: "no", olymp: "no", prep: "",
    salary: "none", work: [], workWhere: "unknown", levels: Object.keys(LEVELS),
    domains: [], budget: "", countries: [], learnLang: false, showOver: false, sig: ""
  });

  let S = load() || defaultState();
  let resultsCache = null;
  let lastSubmissionSig = "";
  let view = { sort: "fit", country: "all", tab: null, parent: false };

  // ───────────── utilitare ─────────────
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      return raw ? Object.assign(defaultState(), JSON.parse(raw)) : null;
    } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* stocare indisponibilă */ }
  }
  // „Lista mea”: programele salvate, păstrate separat ca să nu se piardă la refacerea testului
  const SAVED_KEY = "unifinder-saved-v1";
  let saved = (() => { try { return JSON.parse(localStorage.getItem(SAVED_KEY)) || []; } catch (e) { return []; } })()
    .filter(id => PROGRAMS.some(p => p.id === id));
  function saveSaved() { try { localStorage.setItem(SAVED_KEY, JSON.stringify(saved)); } catch (e) { /* stocare indisponibilă */ } }
  const progById = id => PROGRAMS.find(p => p.id === id);
  const quizDone = () => S.countries.length && S.domains.length && S.budget && S.gpa;
  const $ = (sel, root = document) => root.querySelector(sel);
  const num = v => { const n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : null; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = n => n.toLocaleString("ro-RO");
  const byId = (arr, id) => arr.find(x => x.id === id);

  // ───────────── sincronizare supabase (opțională, fără blocare UI) ─────────────
  const cloud = () => window.UniFinderCloud || null;

  async function syncVariantsFromCloud() {
    const c = cloud();
    if (!c || typeof c.getUser !== "function" || typeof c.loadVariants !== "function") return;
    try {
      const user = await c.getUser();
      if (!user) return;
      const remote = await c.loadVariants();
      if (!Array.isArray(remote) || !remote.length) return;
      const remoteIds = remote
        .map(row => row?.program_id || row?.variant_id || row?.id)
        .filter(id => typeof id === "string" && PROGRAMS.some(p => p.id === id));
      if (!remoteIds.length) return;
      saved = Array.from(new Set([...saved, ...remoteIds]));
      saveSaved();
      refreshHearts();
    } catch (e) { /* ignorăm erorile de rețea în fundal */ }
  }

  async function syncVariantToggle(id, isSaved) {
    const c = cloud();
    if (!c || typeof c.getUser !== "function") return;
    try {
      const user = await c.getUser();
      if (!user) return;
      const p = progById(id);
      if (isSaved && typeof c.saveVariant === "function") {
        await c.saveVariant(id, { program_id: id, program: p?.program, uni: p?.uni, country: p?.country });
      } else if (!isSaved && typeof c.deleteVariant === "function") {
        await c.deleteVariant(id);
      }
    } catch (e) { /* păstrăm starea locală */ }
  }

  async function syncQuizSubmission(list) {
    const c = cloud();
    if (!c || typeof c.getUser !== "function" || typeof c.submitQuiz !== "function") return;
    try {
      const user = await c.getUser();
      if (!user) return;
      const countries = Array.from(new Set((list || []).map(r => r?.p?.country).filter(Boolean)));
      const summary = {
        academicIndex: Number(academicIndex().toFixed(2)),
        profile: S.profile,
        clasa: S.clasa,
        domains: S.domains,
        budget: S.budget,
        topPrograms: (list || []).slice(0, 5).map(r => ({
          id: r.p.id,
          program: r.p.program,
          country: r.p.country,
          chance: r.p.country === "RO" ? r.cb : r.ca
        }))
      };
      const sig = JSON.stringify({ user: user.id, countries, summary });
      if (sig === lastSubmissionSig) return;
      lastSubmissionSig = sig;
      await c.submitQuiz({ ...S }, summary, countries);
    } catch (e) { /* nu blocăm afișarea rezultatelor */ }
  }

  function radioGroup(name, items, current, cls = "options") {
    return `<div class="${cls}" role="radiogroup">` + items.map(it => `
      <label class="opt"><input type="radio" name="${name}" value="${it.id}" ${current === it.id ? "checked" : ""}>
        <span>${it.icon ? `<i class="ico" aria-hidden="true">${it.icon}</i>` : ""}<span>${it.label}${it.sub ? `<small>${it.sub}</small>` : ""}</span></span>
      </label>`).join("") + `</div>`;
  }
  function checkGroup(name, items, current, cls = "chips") {
    return `<div class="${cls}">` + items.map(it => `
      <label class="opt chip"><input type="checkbox" name="${name}" value="${it.id}" ${current.includes(it.id) ? "checked" : ""}>
        <span>${it.label}</span></label>`).join("") + `</div>`;
  }
  function checkCards(name, items, current, cls = "options") {
    return `<div class="${cls}">` + items.map(it => `
      <label class="opt"><input type="checkbox" name="${name}" value="${it.id}" ${current.includes(it.id) ? "checked" : ""}>
        <span><span>${it.label}${it.sub ? `<small>${it.sub}</small>` : ""}</span></span></label>`).join("") + `</div>`;
  }

  // ───────────── calcule ─────────────
  function academicIndex() {
    const gpa = num(S.gpa), en = num(S.en), bac = S.bacUnknown ? null : num(S.bac);
    let idx;
    if (bac != null && gpa != null) idx = 0.7 * bac + 0.3 * gpa; // formula folosită de ASE
    else if (bac != null) idx = bac;
    else {
      idx = (gpa ?? 7) - 0.35; // media de bac iese de obicei puțin sub media din liceu
      if (en != null) idx = 0.75 * idx + 0.25 * en;
    }
    return clamp(idx, 1, 10);
  }

  function domainScores() {
    return DOMAINS.map(d => {
      let s = 0; const why = [];
      const totalSubj = Object.values(d.subj).reduce((a, b) => a + b, 0);
      S.subjects.forEach(sid => {
        if (d.subj[sid]) { s += d.subj[sid]; if (d.subj[sid] >= 1.5) why.push(byId(SUBJECTS, sid).label); }
      });
      const pw = d.prof[S.profile] || 0;
      s += pw * 1.2;
      if (pw >= 2) why.push("profilul tău");
      const cf = careerFit(d.id);
      const pct = Math.round(clamp(100 * s / (totalSubj + 3.6) + cf.adj, 0, 99));
      return { d, pct, why, cf };
    }).sort((a, b) => b.pct - a.pct);
  }

  // cât de bine se potrivește un domeniu cu salariul țintit și cu programul de lucru dorit
  function careerFit(id) {
    const c = CAREER[id], tags = [];
    let adj = 0;
    const target = +S.salary || 0;
    if (target) {
      if (c.five >= target) { adj += 8; tags.push({ t: "atinge salariul țintit", good: true }); }
      else { adj -= Math.min(20, Math.round((target - c.five) / target * 40)); tags.push({ t: "sub salariul țintit" }); }
    }
    if (S.work.length) {
      const m = c.work.filter(w => S.work.includes(w));
      if (m.length) { adj += 5; tags.push({ t: m.map(w => byId(WORK_STYLES, w).label.toLowerCase()).join(", "), good: true }); }
      else adj -= 5;
    }
    return { adj, tags };
  }

  // investiția totală în studii și câte luni de salariu net de început înseamnă
  function roi(p) {
    const c = COUNTRIES[p.country], y = yearsOf(p);
    const dom = p.domains.find(d => S.domains.includes(d)) || p.domains[0];
    const base = p.salary || CAREER[dom];
    const abroad = p.country !== "RO" && S.workWhere !== "ro";
    const k = abroad ? c.salaryFactor : 1;
    const startEUR = base.start / EUR_LEI * k;
    const tuition = (p.country === "RO" ? 0 : p.feeEUR) * y; // în România calculăm pe loc la buget
    const living = c.livingEUR * c.months * y;
    const stipend = (p.stipendEUR || 0) * 12 * y;
    const total = Math.max(0, tuition + living - stipend);
    return { y, dom, abroad, k, base, startEUR, tuition, living, stipend, total, months: total / startEUR,
      extraFee: p.country === "RO" ? p.feeEUR * y : 0, where: abroad ? c.name : "România" };
  }
  const r100 = n => Math.round(n / 100) * 100;
  const yrs = y => `${y.toLocaleString("ro-RO")} ani`;
  function salaryText(ro) {
    return ro.abroad
      ? `~${fmt(r100(ro.startEUR))} € la început · ~${fmt(r100(ro.base.five / EUR_LEI * ro.k))} € după 5 ani`
      : `~${fmt(ro.base.start)} lei la început · ~${fmt(ro.base.five)} lei după 5 ani`;
  }
  function roiTag(m) {
    if (m <= 18) return ["Recuperare rapidă", "high"];
    if (m <= 36) return ["Recuperare medie", "mid"];
    return ["Recuperare lentă", "low"];
  }

  function englishLevel() {
    return { no: 0, plan: 0.5, b2: 2, c1: 3, c2: 4, ielts: 3 }[S.english] ?? 0;
  }

  function evaluate(p, domainPct) {
    const idx = academicIndex();
    const notes = []; // { t, good }
    let gate = true;

    const liked = p.focus.filter(f => S.subjects.includes(f)).length;
    const fit = p.focus.length ? liked / p.focus.length : 0;
    const fitBonus = (fit - 0.3) * 0.5;
    const olymp = { no: 0, jud: 0.15, nat: 0.45, int: 0.9 }[S.olymp] || 0;
    const prep = { none: 6.3, some: 7.8, intense: 9.0 }[S.prep] || 6.8;

    let eff;
    if (p.method === "examen") eff = 0.45 * idx + 0.55 * prep + fitBonus + olymp;
    else if (p.method === "mixt") eff = 0.6 * idx + 0.4 * prep + fitBonus + olymp * 0.7;
    else if (p.method === "vocational") {
      const talent = p.focus.some(f => ["arte", "muzica", "sport"].includes(f) && S.subjects.includes(f));
      eff = 0.5 * idx + 0.5 * (talent ? prep + 0.4 : prep - 1) + olymp * 0.5;
      if (!talent) notes.push({ t: "Admiterea include probe de aptitudini. Fără pregătire specifică (desen, sport, muzică), șansele scad mult." });
    } else eff = idx + fitBonus * 0.6 + olymp * 0.5;

    if (p.method === "examen" && S.prep === "none")
      notes.push({ t: "Admiterea se face prin examen. Începe pregătirea (grile, culegeri) din clasa a XI-a sau cel târziu din toamna clasei a XII-a." });
    if (S.olymp === "int" && p.country === "RO")
      notes.push({ t: "Ca olimpic internațional, poți fi admis fără concurs și poți primi bursă specială (HG 1004/2002).", good: true });
    else if (S.olymp === "nat" && p.country === "RO" && p.method !== "dosar")
      notes.push({ t: "Premiile la etapa națională a olimpiadei aduc bonificații sau chiar admitere fără examen la multe facultăți.", good: true });

    if (p.reqProfile && !p.reqProfile.includes(S.profile)) {
      eff -= 1.0;
      notes.push({ t: "Programul cere de regulă profil real (Mate-Info sau Științe ale Naturii) sau o dovadă a nivelului la matematică/științe, de exemplu cursuri suplimentare sau un test." });
    }

    // limbă
    const en = englishLevel();
    if (p.lang === "en") {
      if (en >= 3) { eff += 0.1; notes.push({ t: "Certificatul tău de engleză acoperă cerința de limbă (IELTS 6.5 / C1).", good: true }); }
      else if (en === 2) { eff -= 0.2; notes.push({ t: "Multe programe cer IELTS 6.5 / C1 Advanced. Cu B2 First vei avea nevoie de un scor mare sau de un examen nou." }); }
      else if (S.english === "plan") notes.push({ t: "Programează IELTS sau Cambridge C1 înainte de termenul de aplicare." });
      else { eff -= 0.6; notes.push({ t: "Fără Cambridge, ai totuși nevoie de un certificat de engleză (IELTS sau TOEFL) pentru acest program." }); }
    } else if (p.lang === "en-ro") {
      if (en >= 2) notes.push({ t: "Certificatul de engleză te poate scuti de testul de limbă al facultății.", good: true });
      else notes.push({ t: "Vei susține un test de limbă engleză eliminatoriu la facultate." });
    } else if (p.lang === "de") {
      const b2ok = p.langMin === "b2";
      if (b2ok && (S.german === "b2" || S.german === "c1")) notes.push({ t: "Nivelul tău de germană este suficient pentru programul dual (minimum B2).", good: true });
      else if (S.german === "c1") notes.push({ t: "Ai nivelul C1 la germană cerut pentru licențele predate în germană.", good: true });
      else if (S.german === "b2") { eff -= 0.4; notes.push({ t: "Ai nevoie de C1 (DSH-2 / TestDaF / DSD II). De la B2 se poate ajunge la C1 în câteva luni de curs intensiv." }); }
      else if (S.learnLang) { eff -= 0.8; notes.push({ t: b2ok ? "Programul cere germană cel puțin B2 (de exemplu DSD II). Plănuiește un an de studiu intensiv al limbii." : "Programul se predă în germană, nivel C1. Ar fi nevoie de 1–2 ani de studiu intensiv al limbii." }); }
      else gate = false;
    } else if (p.lang === "es") {
      if (S.spanish === "b2") notes.push({ t: "Ai nivelul B2 recomandat la spaniolă.", good: true });
      else if (S.spanish === "b1") { eff -= 0.3; notes.push({ t: "Este recomandat nivelul B2 la spaniolă (DELE)." }); }
      else if (S.learnLang) { eff -= 0.6; notes.push({ t: "Programul se predă în spaniolă: ai nevoie de nivelul B2 până la începerea studiilor." }); }
      else gate = false;
    } else if (p.lang === "fr") {
      if (S.french === "b2") notes.push({ t: "Ai nivelul B2 la franceză cerut de universități.", good: true });
      else if (S.french === "b1") { eff -= 0.3; notes.push({ t: "Universitățile cer de regulă franceză B2 (DELF B2 sau TCF)." }); }
      else if (S.learnLang) { eff -= 0.7; notes.push({ t: "Programul se predă în franceză: ai nevoie de DELF B2 până la aplicare." }); }
      else gate = false;
    } else if (p.lang === "no" || p.lang === "sv") {
      const lname = p.lang === "no" ? "norvegiană (Bergenstest)" : "suedeză (Svenska 3)";
      if (S.nordic === "b2") notes.push({ t: `Ai nivelul B2 la ${lname}.`, good: true });
      else if (S.nordic === "start") { eff -= 0.4; notes.push({ t: `Ai nevoie de nivelul B2 la ${lname} până la aplicare.` }); }
      else if (S.learnLang) { eff -= 0.8; notes.push({ t: `Programul se predă în ${lname}, nivel B2: plănuiește un an de limbă.` }); }
      else gate = false;
    }

    if (p.country === "US") {
      if (p.test === "blind") notes.push({ t: "University of California nu ia în calcul SAT/ACT: contează notele, eseurile și activitățile." });
      else {
        eff += { high: 0.5, mid: 0, low: -0.5 }[S.sat] || 0;
        if (p.test === "required" && S.sat === "no") { eff -= 1; notes.push({ t: "SAT sau ACT este obligatoriu aici. Fără el, aplicația nu este completă." }); }
        else if (S.sat === "plan") notes.push({ t: "Programează SAT cel târziu în octombrie, în clasa a XII-a, ca scorul să ajungă la timp." });
        else if (S.sat === "high") notes.push({ t: "Scorul tău SAT de 1400+ te face competitiv(ă) la capitolul teste.", good: true });
        else if (p.test === "optional" && S.sat === "no") notes.push({ t: "SAT este opțional, dar un scor bun întărește dosarul unui candidat internațional." });
      }
      if (S.olymp === "int" || S.olymp === "nat") notes.push({ t: "Premiile la olimpiade sunt foarte apreciate în dosarul american. Pune-le în evidență în secțiunea Honors.", good: true });
      notes.push({ t: "Admiterea e holistică: eseurile, recomandările și activitățile extracurriculare cântăresc cât notele, de aceea procentul de mai sus e plafonat." });
    }

    if (p.country !== "RO" && p.country !== "US") {
      if (S.sat === "high" && p.lang === "en" && p.method === "mixt") { eff += 0.15; notes.push({ t: "Scorul tău SAT nu e obligatoriu aici, dar întărește dosarul la selecție.", good: true }); }
      else if (["plan", "low", "mid", "high"].includes(S.sat) && p.lang === "en")
        notes.push({ t: "Universitățile publice din Europa nu cer SAT. E util mai ales pentru SUA sau pentru universități private (de exemplu, Bocconi sau IE)." });
    }

    const chance = cut => clamp(Math.round(100 / (1 + Math.exp(-1.7 * (eff - cut)))), 3, 97);
    const budget = byId(BUDGETS, S.budget) || BUDGETS[4];
    let res = { p, notes, gate, eff };

    if (p.noBac) notes.push({ t: "Te poți înscrie și fără diplomă de bacalaureat.", good: true });
    if (p.level === "dual") notes.push({ t: "Pe lângă dosarul academic, treci printr-o selecție la companie: pregătește un CV și o scrisoare de intenție." });

    if (p.country === "RO") {
      const hasFee = p.feeEUR > 0;
      res.cb = chance(p.cut.b);
      res.ct = chance(p.cut.t);
      res.feeOk = p.feeEUR <= budget.max;
      res.main = hasFee && res.feeOk ? Math.max(res.cb, res.ct * 0.92) : res.cb;
      res.overBudget = !res.feeOk && res.cb < 15;
      if (!res.feeOk) notes.unshift({ t: `Doar locul la buget se încadrează în bugetul tău; taxa este ${p.feeText.split("(")[0].trim()}.` });
    } else {
      res.ca = chance(p.cut.a);
      if (p.maxChance) res.ca = Math.min(res.ca, p.maxChance);
      res.feeOk = p.feeEUR <= budget.max;
      res.main = res.ca;
      res.overBudget = !res.feeOk && !p.needBlind;
      if (!res.feeOk && p.needBlind) notes.unshift({ t: "Taxa oficială depășește bugetul tău, dar universitatea acoperă integral nevoia financiară demonstrată. Costul real depinde de venitul familiei.", good: true });
    }
    const dom = Math.max(...p.domains.filter(d => S.domains.includes(d)).map(d => domainPct[d] || 0), 0);
    res.rank = 0.55 * Math.min(res.main, 80) + 0.25 * dom + 20 * fit;
    res.roi = roi(p);
    return res;
  }

  function computeResults() {
    const domainPct = Object.fromEntries(domainScores().map(x => [x.d.id, x.pct]));
    const all = PROGRAMS
      .filter(p => S.countries.includes(p.country))
      .filter(p => S.levels.includes(p.level || "licenta"))
      .filter(p => p.domains.some(d => S.domains.includes(d)))
      .map(p => evaluate(p, domainPct));
    langHidden = all.filter(r => !r.gate).length;
    return all.filter(r => r.gate);
  }
  let langHidden = 0;

  function chanceTag(c) {
    if (c >= 70) return ["Șanse mari", "high", ""];
    if (c >= 45) return ["Șanse medii", "mid", "mid"];
    if (c >= 22) return ["Ambițios", "low", "low"];
    return ["Foarte dificil", "vlow", "vlow"];
  }

  // ───────────── pașii chestionarului ─────────────
  const steps = [
    {
      render: () => `
        <div class="step-head"><p class="step-kicker">Filtrul 1 din 4</p>
          <h2>Profilul tău și materiile care te interesează</h2>
          <p>Începem cu ce studiezi acum și ce îți place cu adevărat.</p></div>
        <fieldset class="q-block"><legend>În ce clasă ești?</legend>
          ${radioGroup("clasa", [{ id: "11", label: "Clasa a XI-a" }, { id: "12", label: "Clasa a XII-a" }], S.clasa, "options compact")}</fieldset>
        <fieldset class="q-block"><legend>Ce profil ai la liceu?</legend>
          ${radioGroup("profile", PROFILES, S.profile)}</fieldset>
        <fieldset class="q-block"><legend>Ce materii te interesează?</legend>
          <p class="q-help">Alege cel puțin 2. Contează ce îți place, nu doar notele.</p>
          ${checkGroup("subjects", SUBJECTS, S.subjects)}</fieldset>`,
      read: f => {
        S.clasa = f.clasa.value || S.clasa;
        S.profile = (f.querySelector("input[name=profile]:checked") || {}).value || "";
        S.subjects = [...f.querySelectorAll("input[name=subjects]:checked")].map(i => i.value);
      },
      validate: () => !S.profile ? "Alege profilul de la liceu." : S.subjects.length < 2 ? "Alege cel puțin 2 materii." : ""
    },
    {
      render: () => `
        <div class="step-head"><p class="step-kicker">Filtrul 2 din 4</p>
          <h2>Notele și examenele tale</h2>
          <p>Le folosim ca să estimăm cât de competitiv(ă) ești la fiecare program. Poți pune și estimări.</p></div>
        <div class="num-row">
          <div class="num-field"><label for="f-en">Media de admitere la liceu</label><small>Evaluarea Națională, clasa a VIII-a (opțional)</small>
            <input id="f-en" name="en" type="text" inputmode="decimal" placeholder="ex. 8,75" value="${S.en}"></div>
          <div class="num-field"><label for="f-gpa">Media generală la liceu</label><small>clasele IX–${S.clasa === "11" ? "X (sau de până acum)" : "XI"}</small>
            <input id="f-gpa" name="gpa" type="text" inputmode="decimal" placeholder="ex. 9,20" value="${S.gpa}" required></div>
          <div class="num-field"><label for="f-bac">Media la Bacalaureat</label><small>obținută sau estimată</small>
            <input id="f-bac" name="bac" type="text" inputmode="decimal" placeholder="ex. 9,00" value="${S.bac}" ${S.bacUnknown ? "disabled" : ""}>
            <label class="check"><input type="checkbox" name="bacUnknown" ${S.bacUnknown ? "checked" : ""}> Nu știu încă (o estimăm din mediile tale)</label></div>
        </div>
        <fieldset class="q-block"><legend>Examene Cambridge / certificat de engleză</legend>
          <p class="q-help">Necesare pentru programele în engleză din Olanda, Suedia sau Spania. Dacă nu vrei Cambridge, IELTS sau TOEFL sunt alternative.</p>
          ${radioGroup("english", ENGLISH, S.english)}</fieldset>
        <fieldset class="q-block"><legend>SAT („bacul american”)</legend>
          ${radioGroup("sat", SAT, S.sat, "options compact")}</fieldset>
        <fieldset class="q-block"><legend>Alte limbi pentru studii în străinătate</legend>
          <p class="q-label">Germană</p>${radioGroup("german", GERMAN, S.german, "options compact")}
          <p class="q-label" style="margin-top:14px">Spaniolă</p>${radioGroup("spanish", SPANISH, S.spanish, "options compact")}
          <p class="q-label" style="margin-top:14px">Franceză</p>${radioGroup("french", FRENCH, S.french, "options compact")}
          <p class="q-label" style="margin-top:14px">Norvegiană sau suedeză</p>${radioGroup("nordic", NORDIC, S.nordic, "options compact")}</fieldset>
        <fieldset class="q-block"><legend>Olimpiade școlare</legend>
          ${radioGroup("olymp", OLYMP, S.olymp, "options compact")}</fieldset>
        <fieldset class="q-block"><legend>Cât de pregătit(ă) ești pentru un examen de admitere?</legend>
          <p class="q-help">Contează mult la Medicină, Drept, Informatică sau Politehnică, unde se intră prin examen.</p>
          ${radioGroup("prep", PREP, S.prep)}</fieldset>`,
      mount: f => {
        const cb = f.querySelector("input[name=bacUnknown]"), bac = f.querySelector("#f-bac");
        cb.addEventListener("change", () => { bac.disabled = cb.checked; if (!cb.checked) bac.focus(); });
        f.querySelectorAll(".num-row input[type=text]").forEach(inp => {
          inp.addEventListener("input", () => { inp.value = inp.value.replace(/[^0-9.,]/g, ""); });
        });
      },
      read: f => {
        S.en = f.en.value.trim(); S.gpa = f.gpa.value.trim(); S.bac = f.bac.value.trim();
        S.bacUnknown = f.bacUnknown.checked;
        ["english", "sat", "german", "spanish", "french", "nordic", "olymp", "prep"].forEach(k => {
          const el = f.querySelector(`input[name=${k}]:checked`); S[k] = el ? el.value : "";
        });
      },
      validate: () => {
        const gpa = num(S.gpa), en = num(S.en), bac = num(S.bac);
        if (gpa == null || gpa < 5 || gpa > 10) return "Introdu media generală la liceu (între 5 și 10).";
        if (S.en && (en == null || en < 1 || en > 10)) return "Media de admitere la liceu trebuie să fie între 1 și 10.";
        if (!S.bacUnknown && (bac == null || bac < 5 || bac > 10)) return "Media la Bacalaureat trebuie să fie între 5 și 10, sau bifează „Nu știu încă”.";
        if (!S.english) return "Alege o variantă pentru certificatul de engleză (poți alege „Nu doresc să susțin”).";
        if (!S.sat) return "Alege o variantă pentru SAT (poți alege „Nu doresc să susțin”).";
        if (!S.prep) return "Spune-ne cât de pregătit(ă) ești pentru un examen de admitere.";
        return "";
      }
    },
    {
      render: () => `
        <div class="step-head"><p class="step-kicker">Opțional · perspectiva de carieră</p>
          <h2>Cum vrei să arate viața ta după studii?</h2>
          <p>Alege și ca viitor angajat, nu doar ca elev. Dacă nu te-ai gândit încă la asta, lasă variantele implicite și mergi mai departe.</p></div>
        <fieldset class="q-block"><legend>Ce salariu net pe lună țintești după aproximativ 5 ani de carieră?</legend>
          <p class="q-help">Comparăm cu estimări pe domenii pentru România. Domeniile care ating ținta urcă în recomandări.</p>
          ${radioGroup("salary", SALARY_TARGETS, S.salary, "options pair")}</fieldset>
        <fieldset class="q-block"><legend>Ce program de lucru ți-ai dori?</legend>
          <p class="q-help">Poți alege mai multe variante sau niciuna.</p>
          ${checkCards("work", WORK_STYLES, S.work, "options pair")}</fieldset>
        <fieldset class="q-block"><legend>Unde te vezi lucrând după studii?</legend>
          <p class="q-help">Contează la calculul recuperării investiției, pentru că salariile diferă mult de la o țară la alta.</p>
          ${radioGroup("workWhere", WORK_WHERE, S.workWhere, "options compact")}</fieldset>
        <fieldset class="q-block"><legend>Ce fel de studii iei în calcul?</legend>
          <p class="q-help">Facultatea nu e singurul drum: există și școli postliceale, programe duale cu practică plătită și universități de științe aplicate.</p>
          ${checkCards("levels", Object.entries(LEVELS).map(([id, l]) => ({ id, label: l.label, sub: l.sub })), S.levels, "options pair")}</fieldset>`,
      read: f => {
        S.salary = (f.querySelector("input[name=salary]:checked") || {}).value || "none";
        S.workWhere = (f.querySelector("input[name=workWhere]:checked") || {}).value || "unknown";
        S.work = [...f.querySelectorAll("input[name=work]:checked")].map(i => i.value);
        S.levels = [...f.querySelectorAll("input[name=levels]:checked")].map(i => i.value);
      },
      validate: () => S.levels.length ? "" : "Alege cel puțin un tip de studii."
    },
    {
      render: () => {
        const scores = domainScores();
        const top = scores.filter(x => x.pct >= 35).slice(0, 4);
        if (!S.domains.length) S.domains = (top.length ? top : scores.slice(0, 2)).slice(0, 3).map(x => x.d.id);
        const card = x => `
          <label class="opt domain-opt"><input type="checkbox" name="domains" value="${x.d.id}" ${S.domains.includes(x.d.id) ? "checked" : ""}>
            <span><span class="d-top"><span class="d-name">${x.d.label}</span><span class="match ${x.pct < 35 ? "low" : ""}">${x.pct}% potrivire</span></span>
              <span class="d-desc">${x.d.desc}</span>
              ${x.why.length ? `<span class="d-why">Pentru că: ${x.why.slice(0, 3).join(", ")}</span>` : ""}
              <span class="d-sal">Salariu net estimat: ~${fmt(CAREER[x.d.id].start)} lei la început · ~${fmt(CAREER[x.d.id].five)} lei după 5 ani</span>
              ${x.cf.tags.length ? `<span class="d-tags">${x.cf.tags.map(t => `<i class="${t.good ? "ok" : "no"}">${t.t}</i>`).join("")}</span>` : ""}</span></label>`;
        const topIds = top.map(x => x.d.id);
        return `
          <div class="step-head"><p class="step-kicker">Sugestii pentru tine</p>
            <h2>Domeniile în care te vezi la facultate</h2>
            <p>Pe baza profilului, a materiilor alese și a preferințelor tale de carieră îți recomandăm domeniile de mai jos. Le-am bifat pe cele mai potrivite, dar poți adăuga sau scoate oricâte. Salariile sunt estimări orientative pentru România.</p></div>
          <p class="sub-title">Recomandate</p>
          <div class="domain-grid">${top.map(card).join("") || "<p>Alege din lista de mai jos.</p>"}</div>
          <p class="sub-title">Alte domenii care te-ar putea interesa</p>
          <div class="domain-grid">${scores.filter(x => !topIds.includes(x.d.id)).map(card).join("")}</div>`;
      },
      read: f => { S.domains = [...f.querySelectorAll("input[name=domains]:checked")].map(i => i.value); },
      validate: () => S.domains.length ? "" : "Alege cel puțin un domeniu."
    },
    {
      render: () => `
        <div class="step-head"><p class="step-kicker">Filtrul 3 din 4</p>
          <h2>Ce buget ai pentru taxa de studii, pe an?</h2>
          <p>Ne referim doar la taxa de școlarizare. Costul de trai îl afișăm separat, pe țară, în rezultate.</p></div>
        <fieldset class="q-block"><legend class="sr-only">Buget anual</legend>${radioGroup("budget", BUDGETS, S.budget)}</fieldset>`,
      read: f => { S.budget = (f.querySelector("input[name=budget]:checked") || {}).value || ""; },
      validate: () => S.budget ? "" : "Alege un buget."
    },
    {
      render: () => `
        <div class="step-head"><p class="step-kicker">Filtrul 4 din 4</p>
          <h2>În ce țări ai vrea să studiezi?</h2>
          <p>Poți alege mai multe țări și le compari în rezultate. Avem ${Object.keys(COUNTRIES).length} țări, în Europa și peste ocean.</p></div>
        <fieldset class="q-block"><legend class="sr-only">Țări</legend>
          ${checkGroup("countries", Object.entries(COUNTRIES).map(([id, c]) => ({ id, label: `${flag(id)} ${c.name}` })), S.countries, "options compact")}</fieldset>
        <fieldset class="q-block"><legend>Ești dispus(ă) să înveți limba țării (germană, franceză, spaniolă, norvegiană, suedeză)?</legend>
          <p class="q-help">Dacă nu, îți arătăm doar programele în limbi pe care le știi deja (română, engleză sau cele bifate la pasul 2).</p>
          ${radioGroup("learnLang", [{ id: "yes", label: "Da, îmi asum un an de limbă" }, { id: "no", label: "Nu, doar limbi pe care le știu" }], S.learnLang ? "yes" : "no", "options compact")}</fieldset>`,
      read: f => {
        S.countries = [...f.querySelectorAll("input[name=countries]:checked")].map(i => i.value);
        S.learnLang = (f.querySelector("input[name=learnLang]:checked") || {}).value === "yes";
      },
      validate: () => S.countries.length ? "" : "Alege cel puțin o țară."
    }
  ];

  // ───────────── randare chestionar ─────────────
  const form = $("#quiz-form"), box = $("#step-container"), err = $("#form-error");

  function renderStep() {
    const st = steps[S.step];
    box.innerHTML = st.render();
    if (st.mount) st.mount(form);
    err.textContent = "";
    $("#btn-back").style.visibility = S.step === 0 ? "hidden" : "visible";
    $("#btn-next").innerHTML = S.step === steps.length - 1 ? "Vezi rezultatele →" : "Continuă →";
    $("#progress-fill").style.width = `${(S.step / steps.length) * 100 + 8}%`;
    $("#progress-labels").innerHTML = STEP_LABELS.map((l, i) =>
      `<li class="${i === S.step ? "active" : i < S.step ? "done" : ""}">${l}</li>`).join("");
  }

  function startQuiz(reset) {
    if (reset) { S = defaultState(); save(); lastSubmissionSig = ""; }
    $("#results").hidden = true;
    $("#quiz").hidden = false;
    renderStep();
    $("#quiz").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const st = steps[S.step];
    st.read(form);
    const msg = st.validate();
    if (msg) { err.textContent = msg; return; }
    if (S.step === 0 || S.step === 2) {
      const sig = [S.profile, S.subjects.join(","), S.salary, S.work.join(",")].join("|");
      if (sig !== S.sig) { S.domains = []; S.sig = sig; }
    }
    if (S.step < steps.length - 1) {
      S.step++; save(); renderStep();
      $("#quiz").scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      save(); showResults(true);
    }
  });
  $("#btn-back").addEventListener("click", () => {
    steps[S.step].read(form);
    if (S.step > 0) { S.step--; save(); renderStep(); }
  });
  document.querySelectorAll("[data-start]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault(); startQuiz(false);
  }));

  // ───────────── rezultate ─────────────
  function showResults(shouldSync = false) {
    resultsCache = computeResults();
    view = { sort: "fit", country: "all", tab: S.countries[0], parent: false };
    $("#quiz").hidden = true;
    const r = $("#results");
    r.hidden = false;
    renderResults();
    r.scrollIntoView({ behavior: "smooth", block: "start" });
    if (shouldSync) syncQuizSubmission(resultsCache);
  }

  function profileSummary() {
    const idx = academicIndex();
    const prof = byId(PROFILES, S.profile);
    const eng = byId(ENGLISH, S.english);
    const facts = [
      prof && prof.label,
      `Clasa a ${S.clasa === "11" ? "XI" : "XII"}-a`,
      `Media liceu ${num(S.gpa).toFixed(2)}`,
      S.en ? `Admitere liceu ${num(S.en).toFixed(2)}` : null,
      S.bacUnknown ? "Bac: estimat" : `Bac ${num(S.bac).toFixed(2)}`,
      eng && `Engleză: ${eng.label}`,
      S.german !== "no" ? `Germană ${byId(GERMAN, S.german).label}` : null,
      S.french !== "no" ? `Franceză ${byId(FRENCH, S.french).label}` : null,
      S.olymp !== "no" ? `Olimpiadă: ${byId(OLYMP, S.olymp).label.toLowerCase()}` : null,
      S.salary !== "none" ? `Salariu țintă: ${byId(SALARY_TARGETS, S.salary).label.toLowerCase()}` : null,
      S.work.length ? `Program: ${S.work.map(w => byId(WORK_STYLES, w).label.toLowerCase()).join(", ")}` : null,
      `Buget: ${byId(BUDGETS, S.budget).label}`
    ].filter(Boolean);
    const level = idx >= 9.3 ? "Ești în zona de top: poți ținti programele cele mai competitive." :
      idx >= 8.5 ? "Profil solid: ai șanse bune la majoritatea programelor, iar la cele de top contează examenul și dosarul." :
      idx >= 7.5 ? "Profil mediu: alege atent și combină programele ambițioase cu opțiuni sigure." :
      "Accentul cade pe programele pe dosar mai puțin aglomerate și pe pregătirea pentru examene.";
    return `
      <div class="profile-card">
        <div><h3>Indicele tău academic</h3>
          <div class="score-big">${idx.toFixed(2)}<small> / 10</small></div>
          <p>${S.bacUnknown ? "Estimat din media de liceu" + (S.en ? " și media de admitere la liceu" : "") : "70% bac + 30% media de liceu (formula ASE)"}</p></div>
        <div><div class="profile-facts">${facts.map(f => `<span>${f}</span>`).join("")}</div>
          <p>${level}</p>
          <p>Domenii alese: ${S.domains.map(d => byId(DOMAINS, d).label).join(" · ")}</p></div>
      </div>`;
  }

  function progCard(r) {
    const p = r.p, c = COUNTRIES[p.country], ro = r.roi;
    const methodMap = METHOD;
    const [roiLabel, roiCls] = roiTag(ro.months);
    const costParts = [
      p.country === "RO" ? "taxă 0 € la buget" : `taxe ~${fmt(r100(ro.tuition))} €`,
      `trai ~${fmt(r100(ro.living))} €`,
      ro.stipend ? `minus ~${fmt(r100(ro.stipend))} € primiți de la companie` : ""
    ].filter(Boolean).join(" + ").replace(" + minus", ", minus");
    const meter = (label, val) => {
      const [t, cls, mcls] = chanceTag(val);
      return `<div class="chance-row"><div class="chance-label"><span>${label}</span><b>${val}% · <span class="tag tag-${cls}">${t}</span></b></div>
        <div class="meter ${mcls}"><span style="width:${val}%"></span></div></div>`;
    };
    const chances = p.country === "RO"
      ? meter(p.feeEUR > 0 ? "Loc la buget" : "Șansă de admitere", r.cb) + (p.feeEUR > 0 ? (r.feeOk ? meter("Loc cu taxă", r.ct) : `<p class="chance-label" style="margin-top:10px">Loc cu taxă: peste bugetul ales</p>`) : "")
      : meter("Șansă de admitere", r.ca);
    let placesHtml = "";
    if (p.country === "RO") {
      if (p.places && p.places.b != null) placesHtml = `<div class="fact"><b>Locuri ${p.verified ? "2026 (oficial)" : ""}</b>${fmt(p.places.b)} buget${p.places.t != null ? ` · ${fmt(p.places.t)} taxă` : ""}</div>`;
      else placesHtml = `<div class="fact"><b>Locuri</b>${p.places ? p.places.note : "Verifică oferta oficială 2026"}</div>`;
    } else {
      placesHtml = `<div class="fact"><b>Termen</b>${p.deadline}</div>`;
    }
    const langMap = LANGS;
    const scholar = COUNTRY_RESEARCH[p.country].scholarships[0].replace(/<[^>]+>/g, "").split(":")[0];
    return `
      <article class="prog">
        <div class="prog-top">
          <div>
            <div class="prog-loc">${flag(p.country)}${c.name} · ${p.city}</div>
            <h3>${p.program}</h3>
            <p class="uni">${p.uni}</p>${p.fac ? `<p class="fac">${p.fac}</p>` : ""}
            ${heartBtn(p.id)}
            <div class="badges">
              ${p.level && p.level !== "licenta" ? `<span class="tag tag-level">${LEVELS[p.level].label}</span>` : ""}
              <span class="tag tag-neutral">${methodMap[p.method]}</span>
              <span class="tag tag-neutral">Limba: ${langMap[p.lang]}</span>
              ${r.overBudget ? `<span class="tag tag-low">Peste buget</span>` : ""}
            </div>
          </div>
          <div class="chance-box">${chances}</div>
        </div>
        <div class="prog-facts">
          ${placesHtml}
          <div class="fact"><b>Taxă anuală (UE)</b>${p.country === "RO" && p.feeEUR > 0 ? "0 lei la buget · " : ""}${p.feeText}</div>
          <div class="fact"><b>Cost de trai</b>${c.living}</div>
        </div>
        <div class="roi">
          <div class="roi-item"><b>Salariu net estimat</b>${salaryText(ro)}
            <small>${ro.where}, ${p.salary ? "pentru această calificare" : "domeniul " + byId(DOMAINS, ro.dom).label}${p.country !== "RO" && !ro.abroad ? " (dacă te întorci în țară)" : ""}</small></div>
          <div class="roi-item"><b>Investiție totală</b>~${fmt(r100(ro.total))} € în ${yrs(ro.y)}
            <small>${costParts}${ro.extraFee ? `; pe loc cu taxă, încă ~${fmt(r100(ro.extraFee))} €` : ""}${p.needBlind ? "; calcul fără ajutorul financiar al universității" : ""}</small></div>
          <div class="roi-item"><b>Recuperarea investiției</b>${ro.total ? `≈ ${Math.round(ro.months)} luni de salariu net` : "cost aproape zero"}
            <small><span class="tag tag-${roiCls}">${ro.total ? roiLabel : "Recuperare rapidă"}</span></small></div>
        </div>
        ${r.notes.length ? `<ul class="warn-list">${r.notes.map(n => `<li class="${n.good ? "good" : ""}">${n.t}</li>`).join("")}</ul>` : ""}
        <details class="more"><summary>Cum se intră și ce burse există</summary>
          <div class="more-body">
            <p><b>Modul de admitere:</b> ${p.methodText}</p>
            ${p.places && p.places.note ? `<p><b>Locuri:</b> ${p.places.note}</p>` : ""}
            <p><b>Burse și sprijin:</b> ${scholar}. Vezi mai jos analiza completă pentru ${c.name}.</p>
            <p><a href="${p.url}" target="_blank" rel="noopener">Site-ul oficial de admitere ↗</a>${p.verified ? " · cifre preluate din documentele oficiale 2026" : " · unele cifre sunt estimări, verifică-le pe site-ul oficial"}</p>
          </div>
        </details>
      </article>`;
  }

  function roTable(list) {
    const ro = list.filter(r => r.p.country === "RO" && r.p.places && r.p.places.b != null);
    if (!ro.length) return "";
    return `<div class="r-full"><h4>Locuri la buget și la taxă (admitere 2026) pentru programele tale</h4>
      <div class="ro-table-wrap"><table class="ro-table"><thead><tr><th>Program</th><th>Universitate</th><th style="text-align:right">Buget</th><th style="text-align:right">Taxă</th><th>Mod de admitere</th></tr></thead><tbody>
      ${ro.map(r => `<tr><td>${r.p.program}</td><td>${r.p.uni.replace("Universitatea Națională de Știință și Tehnologie ", "")}</td><td class="num">${fmt(r.p.places.b)}</td><td class="num">${r.p.places.t != null ? fmt(r.p.places.t) : "–"}</td><td>${{ dosar: "Dosar", examen: "Examen", mixt: "Mixt", vocational: "Vocațional" }[r.p.method]}</td></tr>`).join("")}
      </tbody></table></div></div>`;
  }

  function researchPanel(code, list) {
    const R = COUNTRY_RESEARCH[code], c = COUNTRIES[code];
    return `
      <div class="r-grid">
        <div><h4>Sistemul de admitere</h4><p>${R.system}</p></div>
        <div><h4>Recunoașterea bacalaureatului</h4><p>${R.recognition}</p></div>
        <div><h4>Cerințe de limbă</h4><p>${R.language}</p></div>
        <div><h4>Taxe</h4><p>${R.fees}</p><p style="margin-top:8px"><b>Cost de trai:</b> ${c.living}</p></div>
        <div class="r-full"><h4>Burse și sprijin financiar</h4><ul>${R.scholarships.map(s => `<li>${s}</li>`).join("")}</ul></div>
        <div><h4>Termene</h4><p>${R.deadlines}</p></div>
        <div><h4>Unde aplici</h4><p><a href="${c.portal.url}" target="_blank" rel="noopener">${c.portal.label} ↗</a></p></div>
        <div class="r-full"><h4>Birocrație, pe scurt</h4><ol class="paper">${R.paperwork.map(s => `<li>${s}</li>`).join("")}</ol>
          <p class="r-note">Cu Ariadna (Premium) primești lista completă de acte, în ordine, cu termene, modele de cereri și memento-uri. <a href="#premium">Vezi ce face Ariadna</a></p></div>
        ${code === "RO" ? roTable(list) : ""}
        <div class="r-full tip"><b>Sfat UniFinder:</b> ${R.tip}</div>
      </div>`;
  }

  function ariadnaBanner(top) {
    const where = top ? `${top.p.city}` : "orașul ales";
    const what = top ? `${top.p.program}, ${top.p.uni}` : "facultatea aleasă";
    return `
      <aside class="ariadna-banner">
        <div class="ariadna-mark" aria-hidden="true">A</div>
        <div><p class="ariadna-kicker">UniFinder Premium · Ariadna AI</p>
          <p><b>Vrei planul complet pentru ${what}?</b> Ariadna îți caută cazare în ${where}, îți calculează bugetul lunar exact și îți face un plan pas cu pas ca să-ți crești șansele de admitere.</p></div>
        <a href="#premium" class="btn btn-primary">Descoperă Ariadna</a>
      </aside>`;
  }

  function parentSummary(list) {
    const lines = [
      "UniFinder Global – rezumat pentru părinți",
      "",
      `Profil: ${byId(PROFILES, S.profile).label}, clasa a ${S.clasa === "11" ? "XI" : "XII"}-a. Indice academic estimat: ${academicIndex().toFixed(2)} din 10.`,
      `Domenii alese: ${S.domains.map(d => byId(DOMAINS, d).label).join(", ")}.`,
      `Buget pentru taxa de studii: ${byId(BUDGETS, S.budget).label.toLowerCase()}.`,
      "",
      list.length ? "Primele opțiuni, în ordinea potrivirii:" : "Deocamdată nicio opțiune nu se potrivește tuturor filtrelor."
    ];
    list.slice(0, 5).forEach((r, i) => {
      const p = r.p, ro = r.roi;
      const ch = p.country === "RO"
        ? (p.feeEUR > 0 ? `${r.cb}% la buget` + (r.feeOk ? `, ${r.ct}% cu taxă` : "") : `${r.cb}%`)
        : `${r.ca}%`;
      lines.push("", `${i + 1}. ${p.program} – ${p.uni} (${COUNTRIES[p.country].name}, ${p.city})`);
      lines.push(`   Șanse estimate de admitere: ${ch}. ${METHOD[p.method]}.`);
      lines.push(`   Cost total estimat: ~${fmt(r100(ro.total))} € în ${yrs(ro.y)} (taxe și trai)` + (ro.extraFee ? `; pe loc cu taxă, încă ~${fmt(r100(ro.extraFee))} €.` : "."));
      lines.push(`   Salariu net estimat după absolvire (${ro.where}): ${salaryText(ro)}.`);
      if (ro.total) lines.push(`   Costul studiilor înseamnă aproximativ ${Math.round(ro.months)} luni de salariu net de început.`);
      if (p.deadline) lines.push(`   Termen de aplicare: ${p.deadline}.`);
    });
    lines.push("", "Procentele, costurile și salariile sunt estimări orientative. Înainte de orice decizie, verificați site-urile oficiale ale instituțiilor.");
    return lines.join("\n");
  }

  function renderResults() {
    const all = resultsCache;
    let list = all.filter(r => S.showOver || !r.overBudget);
    if (view.country !== "all") list = list.filter(r => r.p.country === view.country);
    const sorters = {
      fit: (a, b) => b.rank - a.rank,
      chance: (a, b) => b.main - a.main,
      cost: (a, b) => a.p.feeEUR - b.p.feeEUR,
      roi: (a, b) => a.roi.months - b.roi.months
    };
    list.sort(sorters[view.sort]);
    const hiddenOver = all.filter(r => r.overBudget).length;
    const countriesWith = S.countries;
    if (!view.tab || !countriesWith.includes(view.tab)) view.tab = countriesWith[0];

    $("#results").innerHTML = `
      <div class="wrap">
        <div class="res-head">
          <div><p class="step-kicker">Rezultatele tale</p><h2>Programele potrivite pentru tine</h2></div>
          <div class="res-actions">
            <button class="btn btn-ghost" data-act="edit">✎ Modifică răspunsurile</button>
            <button class="btn btn-ghost" data-act="parent" aria-expanded="${view.parent}">Rezumat pentru părinți</button>
            <button class="btn btn-small" data-act="restart">Refă testul</button>
          </div>
        </div>
        ${profileSummary()}
        <section class="parent-panel" id="parent-panel" ${view.parent ? "" : "hidden"}>
          <h3>Rezumat pentru părinți</h3>
          <p>Un text scurt, pe înțelesul părinților, cu primele tale opțiuni, șansele, costurile și salariile estimate. Nimic nu se trimite automat: îl copiezi și îl dai mai departe doar dacă vrei.</p>
          <textarea id="parent-text" readonly rows="14" aria-label="Rezumat pentru părinți"></textarea>
          <div class="parent-actions"><button class="btn btn-primary" data-act="copy-parent">Copiază textul</button><span id="copy-status" role="status"></span></div>
        </section>
        ${ariadnaBanner(list[0])}
        <div class="res-toolbar">
          <div class="seg" role="group" aria-label="Filtrează după țară">
            <button data-country="all" class="${view.country === "all" ? "on" : ""}">Toate</button>
            ${countriesWith.map(cc => `<button data-country="${cc}" class="${view.country === cc ? "on" : ""}">${flag(cc)} ${COUNTRIES[cc].name}</button>`).join("")}
          </div>
          <div class="seg" role="group" aria-label="Sortează">
            <button data-sort="fit" class="${view.sort === "fit" ? "on" : ""}">Potrivire</button>
            <button data-sort="chance" class="${view.sort === "chance" ? "on" : ""}">Șanse</button>
            <button data-sort="cost" class="${view.sort === "cost" ? "on" : ""}">Taxă</button>
            <button data-sort="roi" class="${view.sort === "roi" ? "on" : ""}">Recuperare</button>
          </div>
        </div>
        <p class="res-count">${list.length} programe găsite${hiddenOver && !S.showOver ? ` · ${hiddenOver} ascunse pentru că depășesc bugetul — <a href="#" data-act="over">arată-le</a>` : ""}${S.showOver && hiddenOver ? ` · <a href="#" data-act="over">ascunde programele peste buget</a>` : ""}${langHidden ? ` · ${langHidden} ascunse pentru că se predau într-o limbă pe care nu o știi încă (poți schimba asta la ultimul pas)` : ""}</p>
        <div class="prog-list">
          ${list.length ? list.map(progCard).join("") : `<div class="empty"><p><b>Niciun program nu se potrivește tuturor filtrelor.</b></p><p>Încearcă să adaugi un domeniu, o țară sau un tip de studii, să mărești bugetul sau să accepți să înveți limba țării.</p><button class="btn btn-primary" data-act="edit">Modifică răspunsurile</button></div>`}
        </div>

        <section class="research" aria-labelledby="research-title">
          <p class="step-kicker">Cercetare aprofundată</p>
          <h2 id="research-title">Cum intri, ce costă și ce burse există</h2>
          <div class="research-tabs" role="tablist">
            ${countriesWith.map(cc => `<button role="tab" data-tab="${cc}" class="${view.tab === cc ? "on" : ""}" aria-selected="${view.tab === cc}">${flag(cc)} ${COUNTRIES[cc].name}</button>`).join("")}
          </div>
          <div class="research-panel" role="tabpanel">${researchPanel(view.tab, all)}</div>
        </section>

        <section class="research" aria-labelledby="sch-title">
          <p class="step-kicker">Burse pentru tine</p>
          <h2 id="sch-title">Ce burse poți primi și de ce</h2>
          <p class="section-sub">Pentru țările alese, îți spunem la fiecare bursă dacă ești eligibil(ă), ce trebuie verificat sau de ce nu se aplică în cazul tău.</p>
          ${scholarshipsHTML(countriesWith)}
        </section>

        <section class="research" aria-labelledby="tl-title">
          <p class="step-kicker">Calendarul tău</p>
          <h2 id="tl-title">Termenele tale, lună cu lună</h2>
          <p class="section-sub">Toate datele importante pentru țările alese, ${S.clasa === "11" ? "pentru anul în care vei fi în clasa a XII-a" : "pentru admiterea din 2027"}, în ordine.</p>
          ${timelineHTML(countriesWith)}
          <textarea id="tl-text" class="sr-only" readonly aria-hidden="true" tabindex="-1">${timelineText(countriesWith)}</textarea>
          <div class="parent-actions"><button class="btn btn-ghost" data-act="copy-tl">Copiază calendarul</button><span id="tl-status" role="status"></span></div>
        </section>

        <div class="method-note">
          <h3>Cum calculăm șansele</h3>
          <p>Pornim de la indicele tău academic (media de bac și mediile de liceu; dacă nu ai dat încă bacul, îl estimăm). La programele cu examen contează mai mult nivelul de pregătire declarat, iar olimpiadele, potrivirea cu materiile preferate, profilul și certificatele de limbă pot crește sau scădea scorul. Rezultatul îl comparăm cu un <b>prag estimat</b> pentru fiecare program, stabilit după concurența și ultimele medii cunoscute. Procentele sunt <b>orientative</b>, nu o garanție. Numărul de locuri la buget și la taxă provine din documentele oficiale 2026; regulamentele se schimbă în fiecare an, așa că verifică-le înainte să aplici.</p>
          <h3>Cum calculăm salariile și recuperarea investiției</h3>
          <p>Salariile sunt <b>estimări orientative</b> pe domenii, pentru România, pornind de la date publice din 2026 (salariul mediu net pe economie, mediile pe domenii publicate de platformele de recrutare și grilele din sănătate și educație). Pentru alte țări le înmulțim cu un raport aproximativ între salariile de început din țara respectivă și cele din România. <b>Investiția totală</b> înseamnă taxele de școlarizare plus costul de trai pe toată durata studiilor (10 luni pe an în România, 12 în străinătate; în România calculăm pe loc la buget). <b>Recuperarea</b> arată câte luni de salariu net de început înseamnă această sumă. Nu este o promisiune: salariul real depinde de oraș, angajator și de tine.</p>
          <details class="sources"><summary><b>Surse consultate (${SOURCES.length})</b></summary>
            <ol>${SOURCES.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join("")}</ol></details>
        </div>
      </div>`;
    $("#parent-text").value = parentSummary(all.filter(r => !r.overBudget).sort(sorters.fit));
  }

  $("#results").addEventListener("click", e => {
    const b = e.target.closest("button, a");
    if (!b || b.dataset.save) return;
    if (b.dataset.country) { view.country = b.dataset.country; renderResults(); }
    else if (b.dataset.sort) { view.sort = b.dataset.sort; renderResults(); }
    else if (b.dataset.tab) { view.tab = b.dataset.tab; renderResults(); $("#research-title").scrollIntoView({ block: "nearest" }); }
    else if (b.dataset.act === "over") { e.preventDefault(); S.showOver = !S.showOver; save(); renderResults(); }
    else if (b.dataset.act === "edit") { S.step = 0; save(); startQuiz(false); }
    else if (b.dataset.act === "restart") startQuiz(true);
    else if (b.dataset.act === "parent") {
      view.parent = !view.parent; renderResults();
      if (view.parent) $("#parent-panel").scrollIntoView({ block: "nearest" });
    }
    else if (b.dataset.act === "copy-parent") copyFrom($("#parent-text"), $("#copy-status"), "Copiat. Lipește-l într-un mesaj pentru părinți.");
  });

  // ───────────── „Lista mea”: inimioare, bara de jos și comparația ─────────────
  function heartBtn(id) {
    const on = saved.includes(id);
    return `<button type="button" class="heart ${on ? "on" : ""}" data-save="${id}" aria-pressed="${on}" aria-label="${on ? "Scoate din Lista mea" : "Salvează în Lista mea"}">${on ? "♥ Salvat" : "♡ Salvează"}</button>`;
  }
  function refreshHearts() {
    document.querySelectorAll("[data-save]").forEach(b => { b.outerHTML = heartBtn(b.dataset.save); });
    const bar = $("#saved-bar");
    bar.hidden = !saved.length;
    $("#saved-count").textContent = `♥ ${saved.length} ${saved.length === 1 ? "salvat" : "salvate"}`;
    $("#saved-compare").disabled = saved.length < 2;
    if (!$("#compare").hidden) renderCompare();
  }
  function toggleSave(id) {
    const willSave = !saved.includes(id);
    saved = willSave ? [...saved, id] : saved.filter(x => x !== id);
    saveSaved();
    refreshHearts();
    syncVariantToggle(id, willSave);
  }

  function renderCompare() {
    const ids = saved.slice(0, 4);
    const domainPct = Object.fromEntries(domainScores().map(x => [x.d.id, x.pct]));
    const rows = ids.map(id => {
      const p = progById(id), ro = roi(p);
      const ev = quizDone() ? evaluate(p, domainPct) : null;
      const chance = !ev ? "Fă chestionarul ca să vezi șansele" :
        p.country === "RO" ? (p.feeEUR > 0 ? `${ev.cb}% la buget · ${ev.ct}% cu taxă` : `${ev.cb}%`) : `${ev.ca}%`;
      const places = p.places && p.places.b != null ? `${fmt(p.places.b)} buget${p.places.t != null ? ` · ${fmt(p.places.t)} taxă` : ""}` : (p.deadline || "verifică pe site");
      return { p, cells: [
        `${flag(p.country)} ${COUNTRIES[p.country].name}, ${p.city}`,
        p.level && p.level !== "licenta" ? LEVELS[p.level].label : "Licență",
        LANGS[p.lang], METHOD[p.method], chance, p.feeText, yrs(ro.y),
        `~${fmt(r100(ro.total))} €`, salaryText(ro), ro.total ? `≈ ${Math.round(ro.months)} luni` : "cost aproape zero", places
      ] };
    });
    const labels = ["Țara și orașul", "Tip de studii", "Limba", "Admitere", "Șanse estimate", "Taxă anuală", "Durată", "Investiție totală", "Salariu net estimat", "Recuperare", "Locuri / termen"];
    $("#compare").innerHTML = `
      <div class="wrap">
        <div class="res-head"><div><p class="step-kicker">Lista mea</p><h2>Compară programele salvate</h2></div>
          <button class="btn btn-ghost" data-act="close-compare">Închide comparația</button></div>
        ${saved.length > 4 ? `<p class="section-sub">Comparăm primele 4 programe din listă. Scoate unul (♥) ca să vezi altul.</p>` : ""}
        ${ids.length < 2 ? `<div class="empty"><p>Salvează cel puțin două programe (butonul „♡ Salvează”) ca să le compari.</p></div>` : `
        <div class="cmp-wrap"><table class="cmp">
          <thead><tr><th scope="col"></th>${rows.map(r => `<th scope="col"><span class="cmp-name">${r.p.program}</span><span class="cmp-uni">${r.p.uni}</span>${heartBtn(r.p.id)}</th>`).join("")}</tr></thead>
          <tbody>${labels.map((l, i) => `<tr><th scope="row">${l}</th>${rows.map(r => `<td>${r.cells[i]}</td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>`}
        <p class="r-note">Costurile, salariile și șansele sunt estimări orientative. Verifică pe site-urile oficiale înainte să aplici.</p>
      </div>`;
  }
  function openCompare() {
    $("#compare").hidden = false; renderCompare();
    $("#compare").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ───────────── catalogul: toate programele, cu căutare și filtre ─────────────
  const cat = { q: "", country: "", domain: "", level: "", fee: "", shown: 24 };
  function catalogCard(p) {
    const c = COUNTRIES[p.country];
    return `
      <article class="cat-card">
        <div class="prog-loc">${flag(p.country)}${c.name} · ${p.city}</div>
        <h3>${p.program}</h3>
        <p class="uni">${p.uni}</p>
        <div class="badges">
          ${p.level && p.level !== "licenta" ? `<span class="tag tag-level">${LEVELS[p.level].label}</span>` : ""}
          <span class="tag tag-neutral">${METHOD[p.method]}</span>
          <span class="tag tag-neutral">${LANGS[p.lang]}</span>
        </div>
        <p class="cat-fee"><b>Taxă:</b> ${p.feeText}</p>
        ${p.places && p.places.b != null ? `<p class="cat-fee"><b>Locuri 2026:</b> ${fmt(p.places.b)} buget${p.places.t != null ? ` · ${fmt(p.places.t)} taxă` : ""}</p>` : p.deadline ? `<p class="cat-fee"><b>Termen:</b> ${p.deadline}</p>` : ""}
        <div class="cat-actions">${heartBtn(p.id)}<a href="${p.url}" target="_blank" rel="noopener">Site oficial ↗</a></div>
      </article>`;
  }
  function renderCatalog() {
    const q = cat.q.trim().toLowerCase();
    const list = PROGRAMS.filter(p =>
      (!cat.country || p.country === cat.country) &&
      (!cat.domain || p.domains.includes(cat.domain)) &&
      (!cat.level || (p.level || "licenta") === cat.level) &&
      (!cat.fee || p.feeEUR <= +cat.fee) &&
      (!q || [p.program, p.uni, p.city, p.fac, COUNTRIES[p.country].name].join(" ").toLowerCase().includes(q))
    );
    $("#cat-count").textContent = `${list.length} ${list.length === 1 ? "program" : "programe"}`;
    $("#cat-list").innerHTML = list.length
      ? list.slice(0, cat.shown).map(catalogCard).join("")
      : `<div class="empty"><p>Niciun program nu se potrivește căutării. Încearcă alte filtre.</p></div>`;
    $("#cat-more").hidden = list.length <= cat.shown;
  }
  function initCatalog() {
    const opt = (v, l) => `<option value="${v}">${l}</option>`;
    $("#cat-country").innerHTML = opt("", "Toate țările") + Object.entries(COUNTRIES).map(([id, c]) => opt(id, `${c.name} (${PROGRAMS.filter(p => p.country === id).length})`)).join("");
    $("#cat-domain").innerHTML = opt("", "Toate domeniile") + DOMAINS.map(d => opt(d.id, d.label)).join("");
    $("#cat-level").innerHTML = opt("", "Toate tipurile") + Object.entries(LEVELS).map(([id, l]) => opt(id, l.label)).join("");
    $("#cat-fee").innerHTML = opt("", "Orice taxă") + [[0, "Gratuit (0 €)"], [500, "Până la 500 €/an"], [3000, "Până la 3.000 €/an"], [10000, "Până la 10.000 €/an"]].map(([v, l]) => opt(v, l)).join("");
    const bind = (id, key) => $(id).addEventListener("input", e => { cat[key] = e.target.value; cat.shown = 24; renderCatalog(); });
    bind("#cat-q", "q"); bind("#cat-country", "country"); bind("#cat-domain", "domain"); bind("#cat-level", "level"); bind("#cat-fee", "fee");
    $("#cat-more").addEventListener("click", () => { cat.shown += 24; renderCatalog(); });
    renderCatalog();
  }

  // ───────────── burse, cu explicația eligibilității ─────────────
  const OK_LABEL = { da: ["Eligibil(ă)", "high"], poate: ["Verifică condițiile", "mid"], nu: ["Nu ești eligibil(ă)", "vlow"] };
  function scholarshipList(countries) {
    const set = new Set(countries);
    return SCHOLARSHIPS.filter(s => set.has(s.country) || (s.country === "EU" && [...set].some(c => c !== "US" && c !== "CA" && c !== "GB" && c !== "CH")))
      .map(s => ({ s, r: s.rule(S) }))
      .sort((a, b) => ["da", "poate", "nu"].indexOf(a.r.ok) - ["da", "poate", "nu"].indexOf(b.r.ok));
  }
  function scholarshipsHTML(countries) {
    const list = scholarshipList(countries);
    if (!list.length) return `<div class="empty"><p>Nu avem burse înregistrate pentru țările alese.</p></div>`;
    return `<div class="sch-grid">${list.map(({ s, r }) => {
      const [lab, cls] = OK_LABEL[r.ok];
      return `<article class="sch ${r.ok}">
        <div class="sch-top"><span class="prog-loc">${s.country === "EU" ? "Uniunea Europeană" : flag(s.country) + COUNTRIES[s.country].name}</span><span class="tag tag-${cls}">${lab}</span></div>
        <h4>${s.name}</h4>
        <p class="sch-amt">${s.amount}</p>
        <p>${r.why}</p>
        <a href="${s.url}" target="_blank" rel="noopener">Detalii oficiale ↗</a>
      </article>`;
    }).join("")}</div>`;
  }

  // ───────────── calendarul personal de termene ─────────────
  const MONTHS = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie", "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];
  function timelineEvents(countries) {
    const shift = S.clasa === "11" ? 1 : 0;
    const keys = ["ALL", ...countries];
    const needEN = countries.some(c => ["NL", "SE", "DK", "GB", "IE", "US", "CA"].includes(c)) && !["c1", "c2", "ielts"].includes(S.english);
    if (needEN) keys.push("EN");
    if (countries.includes("FR") && S.french !== "b2") keys.push("FRLANG");
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return keys.flatMap(k => (TIMELINE[k] || []).map(e => {
      const [y, m, d] = e.d.split("-").map(Number);
      return { date: new Date(y + shift, m - 1, d), t: e.t, c: k };
    })).filter(e => e.date >= today).sort((a, b) => a.date - b.date);
  }
  function timelineHTML(countries) {
    const ev = timelineEvents(countries);
    if (!ev.length) return `<div class="empty"><p>Nu mai sunt termene în calendarul acestui an.</p></div>`;
    const groups = [];
    ev.forEach(e => {
      const key = `${MONTHS[e.date.getMonth()]} ${e.date.getFullYear()}`;
      if (!groups.length || groups[groups.length - 1].key !== key) groups.push({ key, items: [] });
      groups[groups.length - 1].items.push(e);
    });
    return `<ol class="tl">${groups.map(g => `<li>
      <div class="tl-head"><h4>${g.key}</h4><span class="tl-days">${g.items.map(e => `<span class="tl-day">${e.date.getDate()}</span>`).join(", ")}</span></div>
      <ul>${g.items.map(e =>
        `<li><span class="tl-day-inline">${e.date.getDate()}</span>${COUNTRIES[e.c] ? flag(e.c) : ""}<span>${e.t}</span></li>`).join("")}</ul>
    </li>`).join("")}</ol>`;
  }
  function timelineText(countries) {
    return "Calendarul meu de admitere – UniFinder Global\n\n" + timelineEvents(countries)
      .map(e => `${e.date.getDate()} ${MONTHS[e.date.getMonth()]} ${e.date.getFullYear()}: ${e.t}`).join("\n")
      + "\n\nDatele sunt orientative; verifică termenele exacte pe site-urile oficiale.";
  }

  function copyFrom(ta, st, okMsg) {
    const fallback = () => { ta.focus(); ta.select(); st.textContent = "Textul este selectat: apasă Ctrl+C (sau „Copiază” pe telefon)."; };
    try { navigator.clipboard.writeText(ta.value).then(() => { st.textContent = okMsg; }, fallback); } catch (err) { fallback(); }
  }

  // clicuri comune pentru inimioare și comparație, oriunde apar pe pagină
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-save], [data-act=open-compare], [data-act=close-compare], [data-act=copy-tl]");
    if (!b) return;
    if (b.dataset.save) toggleSave(b.dataset.save);
    else if (b.dataset.act === "open-compare") openCompare();
    else if (b.dataset.act === "close-compare") { $("#compare").hidden = true; }
    else if (b.dataset.act === "copy-tl") copyFrom($("#tl-text"), $("#tl-status"), "Copiat. Îl poți lipi în notițe sau în calendar.");
  });

  // ───────────── secțiunile de pe prima pagină ─────────────
  $("#country-grid").innerHTML = Object.entries(COUNTRIES).map(([id, c]) => `
    <div class="country-card"><h3>${flag(id)}${c.name}</h3>
      <p><strong>Taxe:</strong> ${c.short[0]}</p>
      <p><strong>Admitere:</strong> ${c.short[1]}</p>
      <p><strong>Trai:</strong> ${c.living}</p></div>`).join("");
  $("#stat-programs").textContent = PROGRAMS.length;
  $("#stat-countries").textContent = Object.keys(COUNTRIES).length;
  $("#stat-scholarships").textContent = SCHOLARSHIPS.length;
  initCatalog();
  const schSel = $("#sch-country");
  schSel.innerHTML = Object.entries(COUNTRIES).map(([id, c]) => `<option value="${id}">${c.name}</option>`).join("");
  const renderSch = () => { $("#sch-list").innerHTML = scholarshipsHTML([schSel.value]); };
  schSel.addEventListener("input", renderSch); renderSch();
  refreshHearts();
  syncVariantsFromCloud();
  $("#premium-cta").addEventListener("click", () => { $("#premium-msg").hidden = false; });
  document.querySelectorAll("[data-flag]").forEach(el => { el.outerHTML = flag(el.dataset.flag); });

  // dacă utilizatorul a completat deja chestionarul, îi reafișăm rezultatele
  if (S.countries.length && S.domains.length && S.budget && S.step === steps.length - 1) {
    $("#quiz").hidden = true;
    resultsCache = computeResults();
    view.tab = S.countries[0];
    $("#results").hidden = false;
    renderResults();
  }
})();
