/* UniFinder Global — extindere (noiembrie 2026): țări noi, universități noi, burse și calendar de termene.
   Se încarcă după data.js. Unde nu am găsit cifre oficiale, textele spun „estimare” sau „verifică”. */

/* ───────── Steaguri pentru țările noi ───────── */
Object.assign(FLAG_SVG, {
  GB: '<rect width="9" height="6" fill="#012169"/><path d="M0 0L9 6M9 0L0 6" stroke="#fff" stroke-width="1.2"/><path d="M0 0L9 6M9 0L0 6" stroke="#C8102E" stroke-width=".45"/><path d="M4.5 0V6M0 3H9" stroke="#fff" stroke-width="1.8"/><path d="M4.5 0V6M0 3H9" stroke="#C8102E" stroke-width="1"/>',
  IT: '<rect width="9" height="6" fill="#CE2B37"/><rect width="6" height="6" fill="#fff"/><rect width="3" height="6" fill="#009246"/>',
  FR: '<rect width="9" height="6" fill="#CE1126"/><rect width="6" height="6" fill="#fff"/><rect width="3" height="6" fill="#002654"/>',
  DK: '<rect width="9" height="6" fill="#C8102E"/><rect x="2.7" width=".9" height="6" fill="#fff"/><rect y="2.55" width="9" height=".9" fill="#fff"/>',
  AT: '<rect width="9" height="6" fill="#ED2939"/><rect y="2" width="9" height="2" fill="#fff"/>',
  IE: '<rect width="9" height="6" fill="#FF883E"/><rect width="6" height="6" fill="#fff"/><rect width="3" height="6" fill="#169B62"/>',
  CH: '<rect width="9" height="6" fill="#DA291C"/><rect x="3.9" y="1.2" width="1.2" height="3.6" fill="#fff"/><rect x="2.7" y="2.4" width="3.6" height="1.2" fill="#fff"/>',
  CA: '<rect width="9" height="6" fill="#fff"/><rect width="2.25" height="6" fill="#D52B1E"/><rect x="6.75" width="2.25" height="6" fill="#D52B1E"/><path d="M4.5 1.4l.55 1.1.9-.3-.35 1.2.6.25-1.2.9.1.55h-1.2l.1-.55-1.2-.9.6-.25-.35-1.2.9.3z" fill="#D52B1E"/>'
});

/* scurt rezumat pentru cardurile de țară de pe prima pagină */
Object.assign(COUNTRIES.RO, { short: ["Locuri la buget gratuite", "Dosar sau examen (grilă)"] });
Object.assign(COUNTRIES.NL, { short: ["2.694 €/an (taxa UE 2026–27)", "Dosar + engleză; numerus fixus cu selecție"] });
Object.assign(COUNTRIES.DE, { short: ["0 € taxă, doar contribuție semestrială", "Dosar; majoritatea programelor în germană (C1)"] });
Object.assign(COUNTRIES.ES, { short: ["~700–2.500 €/an", "UNEDasiss + PCE, notă de admitere până la 14"] });
Object.assign(COUNTRIES.NO, { short: ["0 € pentru cetățenii UE", "Samordna opptak; norvegiană B2"] });
Object.assign(COUNTRIES.SE, { short: ["0 € pentru cetățenii UE", "universityadmissions.se; termen 15 ianuarie"] });
Object.assign(COUNTRIES.US, { short: ["~30.000–65.000 $/an; MIT oferă ajutor complet", "Holistică: note, SAT, eseuri, recomandări"] });

/* ───────── Țări noi ───────── */
Object.assign(COUNTRIES, {
  GB: { name: "Marea Britanie", lang: "en", living: "1.300–2.200 €/lună (Londra la limita de sus)", livingEUR: 1600, months: 12, salaryFactor: 2.9,
    portal: { label: "UCAS (înscriere centralizată)", url: "https://www.ucas.com" },
    short: ["~25.000–50.000 £/an (taxă de student internațional)", "UCAS: 15 oct. (Oxford, Cambridge, Medicină) / 13 ian."] },
  IT: { name: "Italia", lang: "it", living: "800–1.200 €/lună (Milano mai scump)", livingEUR: 1000, months: 12, salaryFactor: 1.9,
    portal: { label: "Universitaly (preînscriere) + portalul universității", url: "https://www.universitaly.it" },
    short: ["~150–4.000 €/an, în funcție de venitul familiei", "Programe în engleză; teste de admitere (TOLC, TOL, IMAT)"] },
  FR: { name: "Franța", lang: "fr", living: "900–1.300 €/lună (Paris mai scump)", livingEUR: 1100, months: 12, salaryFactor: 2.4,
    portal: { label: "Parcoursup", url: "https://www.parcoursup.gouv.fr" },
    short: ["178 €/an la licență + CVEC 105 € (2026–27)", "Parcoursup, ianuarie–martie; franceză B2"] },
  DK: { name: "Danemarca", lang: "en", living: "1.100–1.400 €/lună", livingEUR: 1250, months: 12, salaryFactor: 3.3,
    portal: { label: "optagelse.dk", url: "https://www.optagelse.dk" },
    short: ["0 € pentru cetățenii UE", "optagelse.dk, termen 15 martie; multe programe în engleză"] },
  AT: { name: "Austria", lang: "de", living: "950–1.250 €/lună", livingEUR: 1100, months: 12, salaryFactor: 2.7,
    portal: { label: "Portalul universității (de ex. u:space la Uni Wien)", url: "https://studieren.univie.ac.at/en/" },
    short: ["~25 €/semestru (contribuția ÖH) pentru cetățenii UE", "Germană C1; teste de admitere la unele programe"] },
  IE: { name: "Irlanda", lang: "en", living: "1.200–1.700 €/lună (Dublin foarte scump)", livingEUR: 1400, months: 12, salaryFactor: 3.0,
    portal: { label: "CAO (înscriere centralizată)", url: "https://www.cao.ie" },
    short: ["2.500 €/an contribuție studențească (2026–27)", "CAO, termen 1 februarie; bacul se transformă în puncte"] },
  CH: { name: "Elveția", lang: "de", living: "1.800–2.400 €/lună", livingEUR: 2100, months: 12, salaryFactor: 5.0,
    portal: { label: "Portalul ETH / EPFL", url: "https://ethz.ch/en/studies/registration-application.html" },
    short: ["~4.400–4.700 €/an pentru studenți străini (ETH, EPFL)", "Germană sau franceză; primul an e foarte selectiv"] },
  CA: { name: "Canada", lang: "en", living: "1.200–1.800 €/lună", livingEUR: 1500, months: 12, salaryFactor: 3.2,
    portal: { label: "OUAC (Ontario) / portalul universității", url: "https://www.ouac.on.ca" },
    short: ["~30.000–70.000 CAD/an pentru internaționali", "Dosar pe note; termen de regulă 15 ianuarie"] }
});

Object.assign(COUNTRY_RESEARCH, {
  GB: {
    system: "Aplici prin <b>UCAS</b>, la cel mult 5 programe, cu un singur eseu personal (personal statement) și o recomandare de la un profesor. Universitățile dau oferte <i>condiționate</i> de notele finale: de exemplu, o medie minimă la bac și note minime la anumite materii. Oxford, Cambridge, Medicina și multe programe de top au și teste de admitere (TMUA, ESAT, UCAT etc.) și interviuri.",
    recognition: "Bacalaureatul românesc este acceptat, dar pragurile sunt mari la universitățile de top (de regulă peste 9–9,5, cu note mari la materiile de profil). Fiecare universitate își publică cerințele pentru România pe pagina „international entry requirements”.",
    language: "IELTS Academic 6.5–7.5, în funcție de program, sau Cambridge C1 Advanced / C2 Proficiency cu scor echivalent.",
    fees: "După Brexit, studenții din UE plătesc <b>taxa de student internațional</b>: aproximativ 25.000–50.000 £/an la licență (programele de laborator și Medicina sunt cele mai scumpe). Nu au acces la împrumuturile de stat britanice pentru taxe.",
    scholarships: [
      "Bursele pentru studenții internaționali la licență sunt puține și foarte competitive; fiecare universitate le listează pe pagina „scholarships”.",
      "Unele universități au reduceri pentru studenții din UE sau burse pentru familii cu venituri mici; verifică direct.",
      "Pentru majoritatea familiilor din România, costul total (taxă plus trai) depășește 35.000–60.000 £/an, deci e o opțiune doar cu bursă sau buget mare."
    ],
    deadlines: "Pentru intrarea în 2027: <b>15 octombrie 2026</b> la Oxford, Cambridge și majoritatea programelor de Medicină, Stomatologie și Medicină veterinară; <b>13 ianuarie 2027</b> pentru celelalte programe. Testele de admitere au loc de regulă în octombrie.",
    tip: "Dacă ții la Oxford sau Cambridge, pregătirea începe din clasa a XI-a: testul de admitere, lecturi suplimentare în domeniu și exersarea interviului.",
    paperwork: [
      "Îți faci cont pe UCAS, alegi cel mult 5 programe și scrii eseul personal.",
      "Un profesor îți scrie recomandarea direct în UCAS; încarci notele din liceu traduse în engleză.",
      "Te înscrii la testele de admitere cerute (TMUA, ESAT, UCAT) și la interviuri, dacă e cazul.",
      "După oferta finală primești CAS-ul de la universitate și ceri viza de student (Student visa), cu taxa de sănătate (IHS).",
      "Rezervi locul în cămin; multe universități garantează cazare în primul an."
    ]
  },
  IT: {
    system: "Fiecare universitate își face propria selecție. Pentru programele în engleză aplici direct pe portalul universității și faci preînscrierea pe <b>Universitaly</b>. Multe programe au test de admitere: <b>TOLC</b> (CISIA), <b>TOL</b> la Politecnico di Milano sau testul pentru Medicină în engleză.",
    recognition: "Bacalaureatul românesc dă acces la licență. Unele universități cer <i>Dichiarazione di valore</i> sau o declarație de comparabilitate CIMEA pentru diplomă.",
    language: "Programele în engleză cer de regulă B2 (IELTS 5.5–6.5 sau echivalent). Pentru cele în italiană se cere B2 în italiană.",
    fees: "Taxa depinde de <b>venitul familiei</b> (ISEE): de la ~150 € la ~3.000–4.000 €/an la universitățile publice. Studenții cu venituri din străinătate cer un ISEE echivalent (ISEEU parificato) la un centru CAF.",
    scholarships: [
      "<b>Bursele regionale DSU</b> (de exemplu ER.GO în Emilia-Romagna, DiSCo în Lazio, ESU în Veneto): pentru cetățenii UE, în funcție de venit. Pot acoperi taxa, cazarea și o sumă anuală de bani.",
      "Reduceri de taxă pentru rezultate foarte bune, oferite de unele universități (de exemplu Politecnico di Milano)."
    ],
    deadlines: "Diferă de la o universitate la alta: pentru programele în engleză aplicațiile se deschid de regulă din toamnă și se închid între februarie și iulie, adesea în mai multe runde. Testele TOLC se pot da de mai multe ori pe an.",
    tip: "Aplică la bursa DSU în aceeași vară în care te înscrii: termenul e de regulă în iulie–septembrie, iar cazarea în cămin se dă în funcție de ea.",
    paperwork: [
      "Aplici pe portalul universității și faci preînscrierea pe Universitaly.",
      "Te înscrii la testul cerut (TOLC, TOL sau testul de Medicină) și îl susții.",
      "Diploma de bac cu traducere și, după caz, declarația de comparabilitate CIMEA.",
      "Ceri codul fiscal italian (codice fiscale) și ISEE echivalent pentru taxa redusă.",
      "La sosire te înregistrezi la primărie (residenza) și îți deschizi cont bancar."
    ]
  },
  FR: {
    system: "Pentru licență aplici pe <b>Parcoursup</b>, cu până la 10 opțiuni, scrisori de motivație și note din liceu. Universitățile publice nu au examen de admitere, dar programele căutate selectează după dosar. Pentru Medicină se intră prin anul comun PASS sau L.AS, cu selecție la final.",
    recognition: "Bacalaureatul românesc este acceptat ca diplomă de acces. Candidații din UE aplică pe Parcoursup, la fel ca elevii francezi.",
    language: "Majoritatea licențelor se predau în franceză: universitățile cer de regulă <b>B2</b> (DELF B2 sau TCF). Programele de licență în engleză sunt rare la universitățile publice.",
    fees: "Pentru cetățenii UE: <b>178 €/an</b> la licență și 255 €/an la master (2026–2027), plus contribuția CVEC de 105 €.",
    scholarships: [
      "<b>Bourses sur critères sociaux</b> (CROUS): accesibile cetățenilor UE în anumite condiții (de exemplu, dacă un părinte lucrează în Franța sau după o perioadă de ședere).",
      "Ajutorul pentru chirie <b>APL</b> (CAF) se acordă și studenților străini care stau legal în Franța.",
      "Camerele în cămin CROUS sunt ieftine, dar puține: aplică din primăvară."
    ],
    deadlines: "Parcoursup: înscrierea și alegerea opțiunilor aproximativ de la jumătatea lui ianuarie până la jumătatea lui martie, confirmarea dosarului până la începutul lui aprilie, răspunsurile din iunie. Verifică calendarul exact pe parcoursup.gouv.fr.",
    tip: "Dacă vrei Franța, susține DELF B2 în clasa a XI-a sau la începutul clasei a XII-a; fără el, multe opțiuni Parcoursup sunt închise.",
    paperwork: [
      "Îți faci cont pe Parcoursup și alegi până la 10 opțiuni, cu o scrisoare de motivație pentru fiecare.",
      "Încarci notele din clasele a XI-a și a XII-a și certificatul de franceză.",
      "Accepți una dintre propuneri în termenul afișat.",
      "Te înscrii administrativ la universitate și plătești CVEC.",
      "Aplici pentru cămin la CROUS și pentru ajutorul de chirie la CAF."
    ]
  },
  DK: {
    system: "Aplici prin <b>optagelse.dk</b>, la până la 8 programe. Candidații cu diplomă străină intră de regulă pe <i>kvote 2</i>: notele, motivația și, la unele programe, un interviu sau un test. Programele cu multe cereri au selecție mai strictă.",
    recognition: "Bacalaureatul românesc este acceptat; universitățile verifică materiile cerute (de exemplu matematică la nivel A pentru inginerie) și echivalează nivelurile cu cele daneze.",
    language: "Programele în engleză cer de regulă engleză la nivelul „B” danez: IELTS 6.5 sau Cambridge C1.",
    fees: "Universitățile publice <b>nu au taxe de școlarizare</b> pentru cetățenii UE/SEE.",
    scholarships: [
      "<b>SU</b> (sprijinul de stat danez, ~6.000 DKK/lună înainte de impozit) pentru cetățenii UE care au statut de lucrător: de regulă un job de cel puțin 10–12 ore pe săptămână.",
      "Fără taxe de școlarizare, costul principal e traiul; mulți studenți lucrează cu jumătate de normă."
    ],
    deadlines: "<b>15 martie 2027, ora 12:00</b> pentru candidații cu diplomă străină (kvote 2). Documentele care lipsesc, cum e diploma de bac, se trimit de regulă până în iulie.",
    tip: "Pune-ți pe optagelse.dk mai multe programe, în ordinea preferinței: primești o singură ofertă, la prima opțiune pentru care ești admis.",
    paperwork: [
      "Aplici pe optagelse.dk până pe 15 martie, cu foaia matricolă și certificatul de engleză.",
      "Trimiți diploma de bac după ce o primești, până la termenul cerut de universitate.",
      "Accepți locul și te înscrii la universitate.",
      "La sosire ceri certificatul de înregistrare UE și numărul CPR (se fac la International House / primărie).",
      "Cu CPR îți deschizi cont bancar și primești cardul de sănătate."
    ]
  },
  AT: {
    system: "Aplici direct la universitate (de exemplu prin u:space la Universitatea din Viena). Programele foarte căutate, ca Psihologia, Medicina sau Informatica la unele universități, au <b>procedură de admitere</b> cu test, iar înscrierea la test se face de regulă primăvara.",
    recognition: "Bacalaureatul românesc dă acces direct la licență, cu condiția să ai acces la același tip de studii în România.",
    language: "Majoritatea licențelor se predau în germană, nivel <b>C1</b>. Programele de licență în engleză sunt puține (de exemplu Business and Economics la WU Viena).",
    fees: "Cetățenii UE nu plătesc taxă de școlarizare dacă termină în durata normală plus 2 semestre; plătesc doar contribuția ÖH, de aproximativ 25 €/semestru.",
    scholarships: [
      "<b>Studienbeihilfe</b> (sprijin de stat): pentru cetățenii UE, în anumite condiții (de exemplu, statut de lucrător sau ședere de mai mulți ani).",
      "Burse de merit ale universităților (Leistungsstipendium) după primul an."
    ],
    deadlines: "Înscrierea la testele de admitere: de regulă în martie–aprilie. Termenul general de aplicare pentru semestrul de iarnă: <b>5 septembrie</b> (verifică pentru fiecare program). Medicina: înscriere la MedAT în martie, test la începutul lui iulie.",
    tip: "La Medicina din Austria, 20% din locuri sunt rezervate candidaților din UE: testul MedAT contează mai mult decât media de bac.",
    paperwork: [
      "Aplici online pe portalul universității și, dacă e cazul, te înscrii la testul de admitere.",
      "Încarci diploma de bac și foaia matricolă, cu traducere legalizată în germană, și certificatul de germană.",
      "Plătești contribuția ÖH și te înmatriculezi.",
      "La sosire îți înregistrezi adresa (Meldezettel) în 3 zile și ceri certificatul de înregistrare UE în 4 luni."
    ]
  },
  IE: {
    system: "Aplici prin <b>CAO</b>, cu până la 10 opțiuni în ordinea preferinței. Bacalaureatul se transformă în <b>puncte CAO</b> după un tabel de echivalare, iar locurile se dau în ordinea punctajului. Medicina cere și testul HPAT.",
    recognition: "Bacalaureatul românesc este acceptat; fiecare universitate publică tabelul de conversie în puncte și materiile minime cerute (de exemplu matematică).",
    language: "IELTS 6.5 sau echivalent (Cambridge C1), dacă nu ai făcut liceul în engleză.",
    fees: "Cetățenii UE care au locuit în UE cel puțin 3 din ultimii 5 ani nu plătesc taxa de școlarizare (Free Fees Initiative), dar plătesc <b>contribuția studențească de 2.500 €/an</b> (2026–2027).",
    scholarships: [
      "<b>Free Fees Initiative</b>: statul plătește taxa de școlarizare pentru cetățenii UE eligibili.",
      "<b>SUSI</b>: grantul de stat pentru contribuția studențească și trai, cu condiții de rezidență în Irlanda; verifică eligibilitatea.",
      "Burse de merit ale universităților pentru rezultate foarte bune la admitere."
    ],
    deadlines: "<b>1 februarie 2027</b> pentru aplicarea CAO (cu taxă redusă dacă aplici mai devreme); lista de opțiuni se mai poate schimba până la 1 iulie. Ofertele vin în august.",
    tip: "Cazarea în Dublin e foarte greu de găsit: caută din primăvară și ia în calcul și orașe precum Galway, Cork sau Limerick.",
    paperwork: [
      "Aplici pe cao.ie până pe 1 februarie și îți ordonezi opțiunile.",
      "Trimiți diploma de bac și foaia matricolă, cu traducere, după ce le primești.",
      "Accepți oferta în august și plătești contribuția studențească.",
      "La sosire ceri PPS Number (număr personal) și îți deschizi cont bancar."
    ]
  },
  CH: {
    system: "Aplici direct la universitate. La ETH Zürich și EPFL, admiterea pentru diplomele străine depinde de țară și de note: poate fi directă sau cu examen de admitere. <b>Primul an e foarte selectiv</b>: o parte mare dintre studenți nu trec examenele de la finalul lui.",
    recognition: "Bacalaureatul românesc poate da acces direct la ETH sau EPFL doar cu o medie generală mare și anumite materii; altfel se cere un examen de admitere. Verifică cerințele pentru România pe site-ul fiecărei universități.",
    language: "ETH Zürich predă licența în germană, EPFL în franceză (cu tot mai multe cursuri în engleză în anii mai mari). Se cere nivel C1 în limba de predare.",
    fees: "Studenții străini plătesc aproximativ <b>2.190 CHF/semestru</b> la ETH și EPFL (din toamna lui 2025), adică ~4.600 €/an. Sunt discuții despre reducerea taxei pentru studenții din UE; verifică suma actuală.",
    scholarships: [
      "Burse de merit ETH și EPFL sunt mai ales pentru master.",
      "Burse cantonale: rare pentru studenții străini la licență.",
      "Costul vieții e foarte mare: ~2.000 €/lună în Zürich sau Lausanne."
    ],
    deadlines: "Aplicarea pentru semestrul de toamnă: de regulă din noiembrie până la <b>30 aprilie</b> (verifică pe ethz.ch și epfl.ch). Examenele de admitere au loc în primăvară.",
    tip: "Elveția are unele dintre cele mai bune universități tehnice din lume și taxe mici, dar traiul costă de 3 ori mai mult decât în România: fă calculul complet înainte.",
    paperwork: [
      "Aplici online la ETH sau EPFL și plătești taxa de aplicare.",
      "Trimiți diploma de bac, foaia matricolă și certificatul de limbă; dacă e cazul, te înscrii la examenul de admitere.",
      "După admitere ceri permisul de ședere pentru studenți (permis B) la biroul cantonal de migrație, în 14 zile de la sosire.",
      "Încheie o asigurare de sănătate elvețiană sau cere scutire pe baza cardului european (EHIC)."
    ]
  },
  CA: {
    system: "Aplici direct la universitate sau prin <b>OUAC</b>, pentru universitățile din Ontario. Admiterea se face mai ales după <b>note</b> (cu accent pe materiile de profil), la unele programe și cu eseuri sau răspunsuri scurte. SAT-ul nu este cerut, de regulă.",
    recognition: "Bacalaureatul românesc este acceptat; universitățile publică cerințele pentru diplomele din România, de obicei note mari la matematică pentru inginerie și informatică.",
    language: "IELTS 6.5–7.0, TOEFL iBT 90–100 sau Duolingo English Test.",
    fees: "Studenții internaționali plătesc aproximativ <b>30.000–70.000 CAD/an</b> doar pentru taxă (Toronto și UBC sunt la limita de sus), plus trai.",
    scholarships: [
      "<b>Lester B. Pearson</b> (University of Toronto): bursă completă pentru internaționali excepționali, cu nominalizare de la liceu.",
      "<b>International Major Entrance Scholarship</b> (UBC): burse de merit pentru internaționali, uneori și în funcție de nevoie.",
      "Burse automate de intrare pentru note mari la multe universități."
    ],
    deadlines: "De regulă <b>15 ianuarie 2027</b> (Toronto, UBC, McGill); bursele importante au termene mai devreme, în noiembrie–decembrie.",
    tip: "Cu o bursă de intrare și un job part-time (studenții internaționali pot lucra legal în timpul semestrului), Canada poate deveni realistă.",
    paperwork: [
      "Aplici prin OUAC sau portalul universității și plătești taxa de aplicare.",
      "Trimiți foaia matricolă tradusă și certificatul de engleză.",
      "După admitere primești scrisoarea de acceptare și ceri <b>study permit</b> (permis de studii) cu dovada fondurilor.",
      "Obții asigurarea de sănătate a provinciei sau a universității."
    ]
  }
});

/* ───────── Universități și programe noi ───────── */
const _ro = (o) => Object.assign({ country: "RO", lang: "ro", verified: false, places: null }, o);
PROGRAMS.push(
  // ── România: medicină
  _ro({ id: "umfcluj-med", city: "Cluj-Napoca", uni: "UMF „Iuliu Hațieganu” Cluj-Napoca", fac: "Facultatea de Medicină",
    program: "Medicină (generală)", domains: ["med"], method: "examen", years: 6,
    methodText: "Concurs scris tip grilă. În 2026 examenul a avut loc pe 26 iulie, cu 2.064 de candidați pentru 1.204 locuri la toate programele universității; trei candidați au obținut media 10 la Medicină.",
    places: { b: 350, t: 80, note: "Ghidul oficial de admitere 2026; plus 5 locuri pentru românii de pretutindeni" }, verified: true,
    feeEUR: Math.round(20000 / EUR_LEI), feeText: "≈ 18.000–22.000 lei/an (estimare; verifică pe umfcluj.ro)",
    cut: { b: 9.3, t: 8.4 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://umfcluj.ro" }),
  _ro({ id: "umft-med", city: "Timișoara", uni: "UMF „Victor Babeș” Timișoara", fac: "Facultatea de Medicină",
    program: "Medicină (generală)", domains: ["med"], method: "examen", years: 6,
    methodText: "Concurs scris tip grilă, cu sesiune în iulie și, pentru locurile rămase, în septembrie. Oferta de școlarizare și taxele pentru 2026 sunt publicate pe umft.ro.",
    feeEUR: Math.round(18000 / EUR_LEI), feeText: "≈ 15.000–20.000 lei/an (estimare; verifică pe umft.ro)",
    cut: { b: 9.0, t: 8.0 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://www.umft.ro" }),
  _ro({ id: "umfst-med", city: "Târgu Mureș", uni: "UMFST „George Emil Palade” Târgu Mureș", fac: "Facultatea de Medicină",
    program: "Medicină (generală)", domains: ["med"], method: "examen", years: 6,
    methodText: "Concurs scris tip grilă; programul există și cu predare în engleză sau maghiară. Verifică oferta de locuri pe umfst.ro.",
    feeEUR: Math.round(17000 / EUR_LEI), feeText: "≈ 15.000–19.000 lei/an (estimare)",
    cut: { b: 8.8, t: 7.8 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://www.umfst.ro" }),

  // ── România: inginerie și IT
  _ro({ id: "utcn-ac", city: "Cluj-Napoca", uni: "Universitatea Tehnică din Cluj-Napoca (UTCN)", fac: "Facultatea de Automatică și Calculatoare",
    program: "Calculatoare și tehnologia informației", domains: ["it", "eng"], method: "examen", years: 4,
    methodText: "Test scris la matematică (pe calculator). În sesiunea din iulie 2026, candidații care au dat testul au primit cazare gratuită în campusul Observator. UTCN a avut în 2026 aproximativ 5.100 de locuri la licență, dintre care ~3.600 la buget.",
    places: { b: null, t: null, note: "Total UTCN licență 2026: ~3.600 buget din ~5.100 locuri" },
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 9.2, t: 7.8 }, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://admitereonline.utcluj.ro" }),
  _ro({ id: "upt-cti", city: "Timișoara", uni: "Universitatea Politehnica Timișoara (UPT)", fac: "Facultatea de Automatică și Calculatoare",
    program: "Calculatoare și tehnologia informației", domains: ["it", "eng"], method: "examen", years: 4,
    methodText: "Concurs de admitere conform regulamentului UPT (probă de matematică sau rezultate școlare, în funcție de sesiune). Pentru 2026, UPT a anunțat mai multe locuri la buget decât în anul anterior.",
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 8.9, t: 7.3 }, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://www.upt.ro" }),
  _ro({ id: "tuiasi-ac", city: "Iași", uni: "Universitatea Tehnică „Gheorghe Asachi” din Iași (TUIASI)", fac: "Facultatea de Automatică și Calculatoare",
    program: "Calculatoare și tehnologia informației", domains: ["it", "eng"], method: "examen", years: 4,
    methodText: "Concurs de admitere conform regulamentului TUIASI. Universitatea a anunțat pentru 2026 un număr record de locuri bugetate.",
    feeEUR: Math.round(4500 / EUR_LEI), feeText: "≈ 3.500–5.500 lei/an (estimare)",
    cut: { b: 8.7, t: 7.0 }, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://www.tuiasi.ro" }),
  _ro({ id: "unitbv-auto", city: "Brașov", uni: "Universitatea Transilvania din Brașov", fac: "Facultatea de Inginerie Mecanică",
    program: "Autovehicule rutiere", domains: ["eng"], method: "dosar", years: 4,
    methodText: "Admitere pe baza mediei de bacalaureat și a rezultatelor școlare, conform regulamentului UNITBV. Brașov are o industrie auto puternică, cu multe stagii de practică.",
    feeEUR: Math.round(4500 / EUR_LEI), feeText: "≈ 3.500–5.500 lei/an (estimare)",
    cut: { b: 7.8, t: 6.0 }, focus: ["fizica", "mate"], url: "https://admitere.unitbv.ro" }),

  // ── România: științe sociale, economie, drept
  _ro({ id: "ubb-psi", city: "Cluj-Napoca", uni: "Universitatea Babeș-Bolyai (UBB)", fac: "Facultatea de Psihologie și Științe ale Educației",
    program: "Psihologie (RO / EN / HU)", domains: ["psy"], method: "dosar", years: 3,
    methodText: "Admiterea se face conform broșurii UBB 2026 (dosar, cu probă sau interviu la unele linii de studiu). Programul există și cu predare în engleză. Verifică ponderile pe infoadmitere.ubbcluj.ro.",
    places: { b: null, t: null, note: "Total UBB 2026: 5.638 buget / 9.450 taxă la licență" },
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 9.3, t: 7.5 }, focus: ["psiho", "bio"], url: "https://infoadmitere.ubbcluj.ro" }),
  _ro({ id: "ubb-fsega", city: "Cluj-Napoca", uni: "Universitatea Babeș-Bolyai (UBB)", fac: "Facultatea de Științe Economice și Gestiunea Afacerilor (FSEGA)",
    program: "Economie și afaceri (RO / EN / DE)", domains: ["econ"], method: "dosar", years: 3,
    methodText: "Admitere pe dosar, conform broșurii UBB 2026. Multe programe sunt disponibile și în engleză sau germană.",
    feeEUR: Math.round(5500 / EUR_LEI), feeText: "≈ 4.500–6.500 lei/an (estimare)",
    cut: { b: 9.0, t: 6.8 }, focus: ["economie", "mate"], url: "https://econ.ubbcluj.ro" }),
  _ro({ id: "ubb-drept", city: "Cluj-Napoca", uni: "Universitatea Babeș-Bolyai (UBB)", fac: "Facultatea de Drept",
    program: "Drept", domains: ["law"], method: "dosar", years: 4,
    methodText: "Facultatea a renunțat la examenul scris și admite pe dosar (media de bacalaureat). Verifică formula exactă în broșura UBB.",
    feeEUR: Math.round(6500 / EUR_LEI), feeText: "≈ 5.500–7.500 lei/an (estimare)",
    cut: { b: 9.4, t: 7.6 }, focus: ["romana", "istorie"], url: "https://law.ubbcluj.ro" }),
  _ro({ id: "ubb-se", city: "Cluj-Napoca", uni: "Universitatea Babeș-Bolyai (UBB)", fac: "Facultatea de Studii Europene",
    program: "Relații internaționale și studii europene", domains: ["pol"], method: "dosar", years: 3,
    methodText: "Admitere pe dosar, conform broșurii UBB 2026; există linii de studiu în engleză, franceză și germană.",
    feeEUR: Math.round(5500 / EUR_LEI), feeText: "≈ 4.500–6.500 lei/an (estimare)",
    cut: { b: 8.9, t: 6.6 }, focus: ["istorie", "limbi", "engleza"], url: "https://euro.ubbcluj.ro" }),
  _ro({ id: "uaic-drept", city: "Iași", uni: "Universitatea „Alexandru Ioan Cuza” (UAIC)", fac: "Facultatea de Drept",
    program: "Drept", domains: ["law"], method: "dosar", years: 4,
    methodText: "Admitere conform metodologiei UAIC 2026. UAIC a avut 4.342 de locuri la buget la licență în 2026.",
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 9.2, t: 7.2 }, focus: ["romana", "istorie"], url: "https://admitere.uaic.ro" }),
  _ro({ id: "uaic-feaa", city: "Iași", uni: "Universitatea „Alexandru Ioan Cuza” (UAIC)", fac: "Facultatea de Economie și Administrarea Afacerilor (FEAA)",
    program: "Economie, finanțe, marketing", domains: ["econ"], method: "dosar", years: 3,
    methodText: "Admitere pe dosar (media de bacalaureat), conform metodologiei UAIC 2026.",
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 8.7, t: 6.4 }, focus: ["economie", "mate"], url: "https://www.feaa.uaic.ro" }),
  _ro({ id: "uaic-psi", city: "Iași", uni: "Universitatea „Alexandru Ioan Cuza” (UAIC)", fac: "Facultatea de Psihologie și Științe ale Educației",
    program: "Psihologie", domains: ["psy"], method: "dosar", years: 3,
    methodText: "Admitere conform metodologiei UAIC 2026; programul este printre cele mai căutate din Iași.",
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 9.2, t: 7.0 }, focus: ["psiho", "bio"], url: "https://admitere.uaic.ro" }),
  _ro({ id: "uvt-psi", city: "Timișoara", uni: "Universitatea de Vest din Timișoara (UVT)", fac: "Facultatea de Sociologie și Psihologie",
    program: "Psihologie", domains: ["psy"], method: "dosar", years: 3,
    methodText: "Admitere pe dosar, conform metodologiei UVT. În 2024 UVT a avut peste 10.000 de locuri, dintre care peste 4.300 la buget.",
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 9.0, t: 6.8 }, focus: ["psiho", "bio"], url: "https://admitere.uvt.ro" }),
  _ro({ id: "uvt-info", city: "Timișoara", uni: "Universitatea de Vest din Timișoara (UVT)", fac: "Facultatea de Matematică și Informatică",
    program: "Informatică", domains: ["it"], method: "dosar", years: 3,
    methodText: "Admitere conform metodologiei UVT (media de bac, cu pondere pe matematică sau informatică). Timișoara are multe companii IT, deci și stagii.",
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 8.8, t: 6.8 }, focus: ["mate", "info"], url: "https://info.uvt.ro" }),
  _ro({ id: "uvt-feaa", city: "Timișoara", uni: "Universitatea de Vest din Timișoara (UVT)", fac: "Facultatea de Economie și de Administrare a Afacerilor",
    program: "Economie și administrarea afacerilor", domains: ["econ"], method: "dosar", years: 3,
    methodText: "Admitere pe dosar, conform metodologiei UVT.",
    feeEUR: Math.round(4500 / EUR_LEI), feeText: "≈ 4.000–5.500 lei/an (estimare)",
    cut: { b: 8.3, t: 6.0 }, focus: ["economie", "mate"], url: "https://feaa.uvt.ro" }),
  _ro({ id: "snspa-pol", city: "București", uni: "Școala Națională de Studii Politice și Administrative (SNSPA)", fac: "Facultatea de Științe Politice / Comunicare și Relații Publice",
    program: "Științe politice / Comunicare și relații publice", domains: ["pol", "comm"], method: "dosar", years: 3,
    methodText: "Admitere conform regulamentului SNSPA 2026, cu locuri la buget și cu taxă la învățământul cu frecvență. SNSPA a raportat cea mai mare concurență din ultimii 15 ani.",
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 9.1, t: 7.0 }, focus: ["istorie", "romana", "engleza"], url: "https://admitere.snspa.ro" }),

  // ── România: arte și sport
  _ro({ id: "unarte-design", city: "București", uni: "Universitatea Națională de Arte București (UNArte)", fac: "Facultatea de Arte Decorative și Design",
    program: "Design / Arte plastice", domains: ["arts", "arch"], method: "vocational", years: 3,
    methodText: "Probe practice de specialitate (desen, compoziție, portofoliu), apoi media de bac cu pondere mică. Pregătirea artistică contează decisiv.",
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 8.6, t: 7.0 }, focus: ["arte"], url: "https://unarte.org" }),
  _ro({ id: "unmb-muz", city: "București", uni: "Universitatea Națională de Muzică București (UNMB)", fac: "Facultatea de Interpretare Muzicală",
    program: "Interpretare muzicală", domains: ["arts"], method: "vocational", years: 4,
    methodText: "Probe de aptitudini și de interpretare la instrument sau voce, eliminatorii. Se recomandă pregătire de mai mulți ani, de regulă la un liceu de muzică.",
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 8.6, t: 7.0 }, focus: ["muzica"], url: "https://www.unmb.ro" }),
  _ro({ id: "unefs-sport", city: "București", uni: "Universitatea Națională de Educație Fizică și Sport (UNEFS)", fac: "Facultatea de Educație Fizică și Sport / Kinetoterapie",
    program: "Educație fizică și sport / Kinetoterapie", domains: ["sport", "med"], method: "vocational", years: 3,
    methodText: "Probe practice (parcurs aplicativ, probe sportive) și media de bac. La Kinetoterapie concurența e mai mare.",
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 8.0, t: 6.0 }, focus: ["sport", "bio"], url: "https://unefs.ro" }),

  // ── Marea Britanie
  { id: "gb-ox-cs", country: "GB", city: "Oxford", uni: "University of Oxford", fac: "",
    program: "BA Computer Science / Mathematics", domains: ["it", "sci"], lang: "en", method: "mixt", years: 3,
    methodText: "UCAS până pe 15 octombrie, test de admitere (TMUA sau testul de matematică al universității) și interviu academic. Selecție extrem de competitivă; olimpiadele contează mult.",
    feeEUR: 54000, feeText: "≈ 40.000–50.000 £/an (taxă de student internațional)", deadline: "15 octombrie 2026 (UCAS)",
    cut: { a: 9.9 }, maxChance: 15, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat"], url: "https://www.ox.ac.uk/admissions/undergraduate" },
  { id: "gb-cam-natsci", country: "GB", city: "Cambridge", uni: "University of Cambridge", fac: "",
    program: "BA Natural Sciences / Engineering", domains: ["sci", "eng", "bio"], lang: "en", method: "mixt", years: 3,
    methodText: "UCAS până pe 15 octombrie, formularul suplimentar al universității, test de admitere (de exemplu ESAT) și interviu. Notele la matematică și științe trebuie să fie aproape maxime.",
    feeEUR: 47000, feeText: "≈ 37.000–42.000 £/an, plus taxa de colegiu", deadline: "15 octombrie 2026 (UCAS)",
    cut: { a: 9.9 }, maxChance: 15, focus: ["fizica", "chimie", "mate", "bio"], reqProfile: ["mateinfo", "stnat"], url: "https://www.undergraduate.study.cam.ac.uk" },
  { id: "gb-imp-comp", country: "GB", city: "Londra", uni: "Imperial College London", fac: "",
    program: "BEng Computing", domains: ["it", "eng"], lang: "en", method: "mixt", years: 3,
    methodText: "UCAS până pe 13 ianuarie 2027, test TMUA și, pentru unii candidați, interviu. Unul dintre cele mai căutate programe de informatică din Europa.",
    feeEUR: 50000, feeText: "≈ 40.000–45.000 £/an", deadline: "13 ianuarie 2027 (UCAS)",
    cut: { a: 9.7 }, maxChance: 30, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat"], url: "https://www.imperial.ac.uk/study/apply/undergraduate/" },
  { id: "gb-ucl-econ", country: "GB", city: "Londra", uni: "University College London (UCL)", fac: "",
    program: "BSc Economics / Psychology", domains: ["econ", "psy"], lang: "en", method: "dosar", years: 3,
    methodText: "UCAS până pe 13 ianuarie 2027: note, eseu personal și recomandare. La Economie se cer note foarte mari la matematică.",
    feeEUR: 40000, feeText: "≈ 32.000–38.000 £/an", deadline: "13 ianuarie 2027 (UCAS)",
    cut: { a: 9.5 }, maxChance: 40, focus: ["economie", "mate", "psiho"], url: "https://www.ucl.ac.uk/prospective-students/undergraduate" },
  { id: "gb-ed-inf", country: "GB", city: "Edinburgh", uni: "University of Edinburgh", fac: "",
    program: "BSc Informatics / Psychology (4 ani, sistem scoțian)", domains: ["it", "psy"], lang: "en", method: "dosar", years: 4,
    methodText: "UCAS până pe 13 ianuarie 2027. În Scoția licența durează 4 ani. Studenții din UE plătesc taxa de internațional.",
    feeEUR: 36000, feeText: "≈ 28.000–36.000 £/an", deadline: "13 ianuarie 2027 (UCAS)",
    cut: { a: 9.1 }, maxChance: 55, focus: ["info", "mate", "psiho"], url: "https://study.ed.ac.uk/undergraduate" },

  // ── Italia
  { id: "it-polimi-cse", country: "IT", city: "Milano", uni: "Politecnico di Milano", fac: "",
    program: "BSc Computer Science and Engineering / Engineering (EN)", domains: ["it", "eng"], lang: "en", method: "examen", years: 3,
    methodText: "Admitere prin testul TOL (online, în engleză), cu sesiuni din toamnă până în primăvară. Taxa se calculează după venitul familiei (ISEE).",
    feeEUR: 2500, feeText: "≈ 160–3.950 €/an, în funcție de venitul familiei", deadline: "Mai multe runde, de regulă noiembrie–aprilie (verifică)",
    cut: { a: 8.8 }, focus: ["mate", "fizica", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://www.polimi.it/en/prospective-students" },
  { id: "it-unibo-be", country: "IT", city: "Bologna", uni: "Università di Bologna", fac: "",
    program: "BSc Business and Economics (EN)", domains: ["econ"], lang: "en", method: "mixt", years: 3,
    methodText: "Selecție pe baza testului (TOLC sau SAT, după runda de aplicare) și a dosarului. Cea mai veche universitate din Europa.",
    feeEUR: 2000, feeText: "≈ 0–3.000 €/an, în funcție de venitul familiei", deadline: "Mai multe runde, de regulă ianuarie–mai (verifică)",
    cut: { a: 8.5 }, focus: ["economie", "mate"], url: "https://www.unibo.it/en/study" },
  { id: "it-unipd-psy", country: "IT", city: "Padova", uni: "Università di Padova", fac: "",
    program: "BSc Psychological Science (EN)", domains: ["psy"], lang: "en", method: "mixt", years: 3,
    methodText: "Selecție pe baza unui test și a dosarului academic; locuri limitate pentru candidații din UE și din afara UE.",
    feeEUR: 2000, feeText: "≈ 0–2.700 €/an, în funcție de venitul familiei", deadline: "Primăvara (verifică)",
    cut: { a: 8.6 }, focus: ["psiho", "bio"], url: "https://www.unipd.it/en/" },
  { id: "it-sapienza-med", country: "IT", city: "Roma", uni: "Sapienza Università di Roma", fac: "",
    program: "Medicine and Surgery (EN, 6 ani)", domains: ["med"], lang: "en", method: "examen", years: 6,
    methodText: "Admitere prin test național pentru programele de Medicină în engleză; regulile s-au schimbat după reforma din 2025, deci verifică procedura actuală. Concurență foarte mare.",
    feeEUR: 2500, feeText: "≈ 0–3.000 €/an, în funcție de venitul familiei", deadline: "De regulă primăvara (verifică)",
    cut: { a: 9.5 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://www.uniroma1.it/en" },

  // ── Franța
  { id: "fr-sciencespo", country: "FR", city: "Dijon / Paris", uni: "Sciences Po (campusul din Dijon: Europa Centrală și de Est)", fac: "",
    program: "Bachelor (Collège universitaire), program în engleză și franceză", domains: ["pol", "econ", "hum"], lang: "en", method: "mixt", years: 3,
    methodText: "Selecție pe dosar (note, eseuri) și interviu. Campusul din Dijon este dedicat Europei Centrale și de Est, deci foarte potrivit pentru candidații din România.",
    feeEUR: 7000, feeText: "0–~14.000 €/an pentru cetățenii UE, în funcție de venitul familiei", deadline: "De regulă iarna (verifică pe sciencespo.fr)",
    cut: { a: 9.2 }, maxChance: 45, focus: ["istorie", "engleza", "limbi", "economie"], url: "https://www.sciencespo.fr/college/en/" },
  { id: "fr-sorbonne-sci", country: "FR", city: "Paris", uni: "Sorbonne Université", fac: "",
    program: "Licence Sciences (matematică, fizică, biologie, informatică)", domains: ["sci", "bio", "it"], lang: "fr", method: "dosar", years: 3,
    methodText: "Aplicare pe Parcoursup, cu dosar și scrisoare de motivație. Se predă în franceză (B2).",
    feeEUR: 290, feeText: "178 €/an + CVEC 105 € (2026–2027)", deadline: "Parcoursup: ianuarie–martie 2027",
    cut: { a: 8.2 }, focus: ["mate", "fizica", "bio", "info"], url: "https://www.sorbonne-universite.fr" },
  { id: "fr-saclay", country: "FR", city: "Paris-Saclay", uni: "Université Paris-Saclay", fac: "",
    program: "Licence Mathématiques / Physique / Informatique", domains: ["sci", "it", "eng"], lang: "fr", method: "dosar", years: 3,
    methodText: "Aplicare pe Parcoursup. Universitate cu profil științific puternic, aproape de multe centre de cercetare. Se predă în franceză.",
    feeEUR: 290, feeText: "178 €/an + CVEC 105 €", deadline: "Parcoursup: ianuarie–martie 2027",
    cut: { a: 8.4 }, focus: ["mate", "fizica", "info"], reqProfile: ["mateinfo", "stnat"], url: "https://www.universite-paris-saclay.fr" },
  { id: "fr-upcite-med", country: "FR", city: "Paris", uni: "Université Paris Cité", fac: "",
    program: "Medicină prin anul comun PASS", domains: ["med"], lang: "fr", method: "mixt", years: 6,
    methodText: "Intrare pe Parcoursup în anul comun PASS; la finalul lui, doar o parte dintre studenți trec mai departe la Medicină, după note și uneori interviu. Se predă în franceză.",
    feeEUR: 290, feeText: "178 €/an + CVEC 105 €", deadline: "Parcoursup: ianuarie–martie 2027",
    cut: { a: 9.2 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://u-paris.fr" },
  { id: "fr-uga-info", country: "FR", city: "Grenoble", uni: "Université Grenoble Alpes", fac: "",
    program: "Licence Informatique", domains: ["it"], lang: "fr", method: "dosar", years: 3,
    methodText: "Aplicare pe Parcoursup. Grenoble e un oraș studențesc cu costuri mai mici decât Parisul și o industrie tehnologică puternică.",
    feeEUR: 290, feeText: "178 €/an + CVEC 105 €", deadline: "Parcoursup: ianuarie–martie 2027",
    cut: { a: 7.8 }, focus: ["info", "mate"], url: "https://www.univ-grenoble-alpes.fr" },

  // ── Danemarca
  { id: "dk-dtu-eng", country: "DK", city: "Lyngby (Copenhaga)", uni: "Technical University of Denmark (DTU)", fac: "",
    program: "BSc General Engineering (EN)", domains: ["eng", "sci"], lang: "en", method: "dosar", years: 3,
    methodText: "Aplicare pe optagelse.dk până pe 15 martie (kvote 2): note, matematică și fizică la nivel avansat și engleză. Program interdisciplinar în engleză.",
    feeEUR: 0, feeText: "0 € pentru cetățenii UE", deadline: "15 martie 2027",
    cut: { a: 8.7 }, focus: ["mate", "fizica", "chimie"], reqProfile: ["mateinfo", "stnat"], url: "https://www.dtu.dk/english/education/undergraduate" },
  { id: "dk-cbs-ib", country: "DK", city: "Copenhaga", uni: "Copenhagen Business School (CBS)", fac: "",
    program: "BSc International Business (EN)", domains: ["econ"], lang: "en", method: "mixt", years: 3,
    methodText: "Aplicare pe optagelse.dk până pe 15 martie; selecție pe note și, pentru kvote 2, pe un test sau o evaluare suplimentară. Unul dintre cele mai căutate programe de business din nordul Europei.",
    feeEUR: 0, feeText: "0 € pentru cetățenii UE", deadline: "15 martie 2027",
    cut: { a: 9.1 }, focus: ["economie", "mate", "engleza"], url: "https://www.cbs.dk/en/study/bachelor" },
  { id: "dk-au-eba", country: "DK", city: "Aarhus", uni: "Aarhus University", fac: "",
    program: "BSc Economics and Business Administration (EN)", domains: ["econ"], lang: "en", method: "dosar", years: 3,
    methodText: "Aplicare pe optagelse.dk până pe 15 martie; se cere matematică la nivel bun și engleză.",
    feeEUR: 0, feeText: "0 € pentru cetățenii UE", deadline: "15 martie 2027",
    cut: { a: 8.4 }, focus: ["economie", "mate"], url: "https://international.au.dk/education/" },
  { id: "dk-sdu-es", country: "DK", city: "Odense", uni: "University of Southern Denmark (SDU)", fac: "",
    program: "BA European Studies (EN)", domains: ["pol", "lang"], lang: "en", method: "dosar", years: 3,
    methodText: "Aplicare pe optagelse.dk până pe 15 martie; dosar și engleză. SDU recomandă și testul uniTEST pentru candidații cu bacalaureat românesc.",
    feeEUR: 0, feeText: "0 € pentru cetățenii UE", deadline: "15 martie 2027",
    cut: { a: 7.8 }, focus: ["istorie", "limbi", "engleza"], url: "https://www.sdu.dk/en/uddannelse/bachelor" },

  // ── Austria
  { id: "at-wu-be", country: "AT", city: "Viena", uni: "WU Wien (Vienna University of Economics and Business)", fac: "",
    program: "BSc Business and Economics (EN)", domains: ["econ"], lang: "en", method: "examen", years: 3,
    methodText: "Program în engleză cu procedură de admitere (test) din cauza numărului mare de candidați. Pentru cetățenii UE nu există taxă de școlarizare în durata normală de studiu.",
    feeEUR: 50, feeText: "~25 €/semestru (contribuția ÖH)", deadline: "Înscrierea la procedura de admitere: de regulă primăvara (verifică)",
    cut: { a: 8.5 }, focus: ["economie", "mate", "engleza"], url: "https://www.wu.ac.at/en/programs/bachelors-programs" },
  { id: "at-univie-psy", country: "AT", city: "Viena", uni: "Universität Wien", fac: "",
    program: "BSc Psychologie", domains: ["psy"], lang: "de", method: "examen", years: 3,
    methodText: "Procedură de admitere cu test (înscriere primăvara, test vara). Se predă în germană (C1).",
    feeEUR: 50, feeText: "~25 €/semestru (contribuția ÖH)", deadline: "Înscrierea la test: de regulă martie–aprilie",
    cut: { a: 8.8 }, focus: ["psiho", "bio"], url: "https://studieren.univie.ac.at/en/" },
  { id: "at-tuw-inf", country: "AT", city: "Viena", uni: "TU Wien", fac: "",
    program: "BSc Informatik", domains: ["it"], lang: "de", method: "mixt", years: 3,
    methodText: "Aplicare online; la unele programe de informatică există procedură de admitere. Se predă în germană (C1).",
    feeEUR: 50, feeText: "~25 €/semestru (contribuția ÖH)", deadline: "Verifică pe tuwien.at (de regulă primăvara–vara)",
    cut: { a: 8.2 }, focus: ["info", "mate"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://www.tuwien.at/en/studies" },
  { id: "at-meduni-med", country: "AT", city: "Viena", uni: "Medizinische Universität Wien", fac: "",
    program: "Humanmedizin (Medicină, 6 ani)", domains: ["med"], lang: "de", method: "examen", years: 6,
    methodText: "Admitere prin testul MedAT (înscriere în martie, test la începutul lui iulie). 20% din locuri sunt rezervate candidaților din UE. Se predă în germană.",
    feeEUR: 50, feeText: "~25 €/semestru (contribuția ÖH)", deadline: "Înscrierea la MedAT: martie 2027",
    cut: { a: 9.6 }, focus: ["bio", "chimie", "fizica"], reqProfile: ["stnat", "mateinfo"], url: "https://www.meduniwien.ac.at" },

  // ── Irlanda
  { id: "ie-tcd-cs", country: "IE", city: "Dublin", uni: "Trinity College Dublin", fac: "",
    program: "Computer Science (BA, 4 ani)", domains: ["it"], lang: "en", method: "dosar", years: 4,
    methodText: "Aplicare prin CAO până pe 1 februarie. Bacalaureatul se transformă în puncte CAO, iar locurile se dau după punctaj.",
    feeEUR: 2500, feeText: "2.500 €/an contribuție studențească (taxa e plătită de stat pentru cetățenii UE eligibili)", deadline: "1 februarie 2027 (CAO)",
    cut: { a: 9.2 }, focus: ["mate", "info"], url: "https://www.tcd.ie/study/undergraduate/" },
  { id: "ie-ucd-bus", country: "IE", city: "Dublin", uni: "University College Dublin (UCD)", fac: "",
    program: "Commerce / Economics (4 ani)", domains: ["econ"], lang: "en", method: "dosar", years: 4,
    methodText: "Aplicare prin CAO până pe 1 februarie, după punctaj. Mulți studenți fac un an de stagiu sau în străinătate.",
    feeEUR: 2500, feeText: "2.500 €/an contribuție studențească", deadline: "1 februarie 2027 (CAO)",
    cut: { a: 8.8 }, focus: ["economie", "mate"], url: "https://www.ucd.ie/study/" },
  { id: "ie-ucd-med", country: "IE", city: "Dublin", uni: "University College Dublin (UCD)", fac: "",
    program: "Medicine (6 ani)", domains: ["med"], lang: "en", method: "examen", years: 6,
    methodText: "Aplicare prin CAO până pe 1 februarie și testul HPAT (februarie). Punctajul combină notele cu rezultatul la HPAT; locurile pentru UE sunt puține.",
    feeEUR: 2500, feeText: "2.500 €/an contribuție studențească (verifică dacă se aplică Free Fees la Medicină)", deadline: "1 februarie 2027 (CAO) + HPAT",
    cut: { a: 9.6 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://www.ucd.ie/medicine/" },

  // ── Elveția
  { id: "ch-eth-inf", country: "CH", city: "Zürich", uni: "ETH Zürich", fac: "",
    program: "BSc Informatik", domains: ["it", "sci"], lang: "de", method: "examen", years: 3,
    methodText: "Admitere directă sau cu examen de admitere, în funcție de diplomă și note. Se predă în germană; primul an are examene foarte selective.",
    feeEUR: 4600, feeText: "≈ 2.190 CHF/semestru pentru studenți străini (~4.600 €/an)", deadline: "30 aprilie (verifică pe ethz.ch)",
    cut: { a: 9.6 }, maxChance: 40, focus: ["mate", "info", "fizica"], reqProfile: ["mateinfo", "stnat"], url: "https://ethz.ch/en/studies/registration-application.html" },
  { id: "ch-epfl-cs", country: "CH", city: "Lausanne", uni: "EPFL", fac: "",
    program: "Bachelor Informatique / Ingénierie", domains: ["it", "eng"], lang: "fr", method: "mixt", years: 3,
    methodText: "Admitere pe dosar (diplomă cu medie mare) sau examen, în funcție de țară; primul an (propédeutique) are o rată mare de eșec. Se predă în franceză.",
    feeEUR: 4600, feeText: "≈ 2.190 CHF/semestru pentru studenți străini", deadline: "30 aprilie (verifică pe epfl.ch)",
    cut: { a: 9.4 }, maxChance: 45, focus: ["mate", "info", "fizica"], reqProfile: ["mateinfo", "stnat"], url: "https://www.epfl.ch/education/admission/" },

  // ── Canada
  { id: "ca-uoft-cs", country: "CA", city: "Toronto", uni: "University of Toronto", fac: "",
    program: "BSc Computer Science", domains: ["it"], lang: "en", method: "dosar", years: 4,
    methodText: "Aplicare prin OUAC până pe 15 ianuarie: note (accent pe matematică), plus un profil personal scurt la unele programe. Locurile de la Computer Science sunt foarte limitate.",
    feeEUR: 45000, feeText: "≈ 60.000–70.000 CAD/an pentru internaționali", deadline: "15 ianuarie 2027 (OUAC)",
    cut: { a: 9.4 }, maxChance: 40, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat"], url: "https://future.utoronto.ca" },
  { id: "ca-ubc-sci", country: "CA", city: "Vancouver", uni: "University of British Columbia (UBC)", fac: "",
    program: "BSc Science / BA Arts", domains: ["sci", "bio", "psy", "pol"], lang: "en", method: "dosar", years: 4,
    methodText: "Aplicare online până pe 15 ianuarie: note și un profil personal cu răspunsuri scurte. UBC are bursa International Major Entrance Scholarship.",
    feeEUR: 33000, feeText: "≈ 45.000–60.000 CAD/an pentru internaționali", deadline: "15 ianuarie 2027",
    cut: { a: 9.0 }, maxChance: 55, focus: ["bio", "chimie", "psiho", "istorie"], url: "https://you.ubc.ca" },
  { id: "ca-mcgill-eng", country: "CA", city: "Montréal", uni: "McGill University", fac: "",
    program: "BEng Engineering / BA Economics", domains: ["eng", "econ"], lang: "en", method: "dosar", years: 4,
    methodText: "Aplicare online până pe 15 ianuarie, pe baza notelor. Montréal e un oraș bilingv, cu costuri de trai mai mici decât Toronto sau Vancouver.",
    feeEUR: 30000, feeText: "≈ 35.000–60.000 CAD/an pentru internaționali", deadline: "15 ianuarie 2027",
    cut: { a: 8.9 }, maxChance: 60, focus: ["mate", "fizica", "economie"], url: "https://www.mcgill.ca/undergraduate-admissions" },

  // ── Mai multe programe în țările existente
  { id: "nl-uu-psy", country: "NL", city: "Utrecht", uni: "Utrecht University", fac: "",
    program: "BSc Liberal Arts and Sciences / Psychology", domains: ["psy", "hum"], lang: "en", method: "mixt", years: 3,
    methodText: "Dosar academic și, la programele cu selecție, motivație și interviu. Se cere engleză C1.",
    feeEUR: 2694, feeText: "2.694 €/an (taxa legală UE, 2026–2027)", deadline: "15 ianuarie dacă are selecție, altfel 1 mai (verifică)",
    cut: { a: 8.4 }, focus: ["psiho", "istorie", "engleza"], url: "https://www.uu.nl/en/bachelors" },
  { id: "nl-eur-ibeb", country: "NL", city: "Rotterdam", uni: "Erasmus University Rotterdam", fac: "",
    program: "BSc International Bachelor Economics and Business Economics (IBEB)", domains: ["econ"], lang: "en", method: "mixt", years: 3,
    methodText: "Program cu selecție: dosar, matematică la nivel avansat și, după caz, teste online. Se cere engleză C1.",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "15 ianuarie 2027 (dacă are numerus fixus) – verifică",
    cut: { a: 8.9 }, focus: ["economie", "mate"], reqProfile: ["mateinfo", "stnat"], url: "https://www.eur.nl/en/education/bachelor" },
  { id: "de-tum-mt", country: "DE", city: "Heilbronn", uni: "Technische Universität München (TUM) – Campus Heilbronn", fac: "",
    program: "BSc Management and Technology (EN)", domains: ["econ", "eng"], lang: "en", method: "mixt", years: 3,
    methodText: "Program în engleză, cu procedură de evaluare a aptitudinilor (note și scrisoare de motivație). Pentru cetățenii UE, fără taxă de școlarizare.",
    feeEUR: 300, feeText: "0 € taxă; contribuție semestrială ~150 €", deadline: "15 iulie (verifică)",
    cut: { a: 8.6 }, focus: ["economie", "mate", "engleza"], url: "https://www.tum.de/en/studies/application" },
  { id: "es-uam", country: "ES", city: "Madrid", uni: "Universidad Autónoma de Madrid", fac: "",
    program: "Grado en Psicología / Biología", domains: ["psy", "bio"], lang: "es", method: "dosar", years: 4,
    methodText: "UNEDasiss + PCE, apoi preînscriere în Comunidad de Madrid. Se predă în spaniolă.",
    feeEUR: 1300, feeText: "≈ 1.000–1.600 €/an", deadline: "PCE în mai/iunie; preînscriere în iunie–iulie",
    cut: { a: 8.6 }, focus: ["psiho", "bio"], url: "https://www.uam.es" },
  { id: "se-chalmers", country: "SE", city: "Göteborg", uni: "Chalmers University of Technology", fac: "",
    program: "Civilingenjör (inginerie, SV) / programe de licență", domains: ["eng", "it"], lang: "sv", method: "dosar", years: 5,
    methodText: "Aplicare pe universityadmissions.se. Programele de licență se predau în suedeză (Svenska 3); multe mastere sunt în engleză.",
    feeEUR: 0, feeText: "0 € pentru cetățenii UE", deadline: "16 oct. 2026 – 15 ian. 2027",
    cut: { a: 8.7 }, focus: ["mate", "fizica", "info"], reqProfile: ["mateinfo", "stnat"], url: "https://www.chalmers.se/en/education/" },
  { id: "us-umich-eng", country: "US", city: "Ann Arbor, Michigan", uni: "University of Michigan", fac: "College of Engineering",
    program: "BSE Engineering (Computer, Mechanical, Aerospace)", domains: ["eng", "it"], lang: "en", method: "mixt", years: 4,
    methodText: "Common App: note, eseuri, recomandări și activități. SAT/ACT opțional. Ingineria de la Michigan e printre cele mai bune programe publice din SUA.",
    feeEUR: 57000, feeText: "≈ 60.000–65.000 $/an taxa pentru non-rezidenți", deadline: "1 noiembrie (Early Action) / 1 februarie",
    cut: { a: 9.5 }, maxChance: 40, test: "optional", focus: ["mate", "fizica"], reqProfile: ["mateinfo", "stnat"], url: "https://admissions.umich.edu" }
);

/* ───────── Burse și sprijin financiar ─────────
   rule: o funcție (S) => { ok: "da" | "poate" | "nu", why } evaluată pe răspunsurile elevului */
const SCHOLARSHIPS = [
  { id: "ro-merit", country: "RO", name: "Burse de performanță și de merit", amount: "~1.000–1.350 lei/lună (exemplu TUIASI 2026)", who: "Studenții la buget cu cele mai bune rezultate", url: "https://www.edu.ro",
    rule: S => ({ ok: "da", why: "Se acordă la toate universitățile de stat, după media de admitere în anul I, apoi după rezultatele din fiecare semestru." }) },
  { id: "ro-social", country: "RO", name: "Burse sociale", amount: "925 lei/lună (proiect național, 2026)", who: "Studenții din familii cu venituri mici", url: "https://www.capital.ro/burse-in-romania-de-peste-900-de-lei-luna-cine-poate-primi-banii-aplicatiile-trebuie-trimise-pana-pe-6-martie.html",
    rule: S => ({ ok: "poate", why: "Depinde de venitul net lunar pe membru de familie. Se cer acte doveditoare la începutul anului universitar." }) },
  { id: "ro-olimp", country: "RO", name: "Burse și admitere fără concurs pentru olimpici (HG 1004/2002)", amount: "bursă specială pe durata studiilor", who: "Premianții la olimpiadele școlare internaționale", url: "https://www.edu.ro",
    rule: S => S.olymp === "int" ? { ok: "da", why: "Ai rezultate la etapa internațională: ai dreptul la admitere fără concurs și la bursă specială." }
      : S.olymp === "nat" ? { ok: "poate", why: "Premiile la etapa națională aduc bonificații sau admitere fără examen la multe facultăți, dar bursa specială e pentru olimpicii internaționali." }
      : { ok: "nu", why: "Se adresează olimpicilor cu premii la etapa internațională." } },
  { id: "ro-rural", country: "RO", name: "Locuri la buget rezervate absolvenților de licee din mediul rural", amount: "loc la buget, fără taxă", who: "Absolvenții unui liceu din mediul rural", url: "https://admitere.pub.ro",
    rule: S => ({ ok: "poate", why: "Dacă ai absolvit un liceu din mediul rural, concurezi și pe aceste locuri separate (de exemplu la UB și Politehnica)." }) },
  { id: "ro-upb-grant", country: "RO", name: "Granturi de școlarizare POLITEHNICA București", amount: "acoperă taxa, parțial sau integral", who: "Studenții admiși pe locuri cu taxă la UNSTPB", url: "https://admitere.pub.ro",
    rule: S => ({ ok: "poate", why: "Universitatea poate acorda granturi din bugetul propriu admișilor la taxă, în limita locurilor stabilite." }) },
  { id: "eu-erasmus", country: "EU", name: "Erasmus+ (semestru sau an în străinătate)", amount: "~300–700 €/lună, în funcție de țară", who: "Orice student înmatriculat într-o universitate cu acord Erasmus", url: "https://erasmus-plus.ec.europa.eu",
    rule: S => ({ ok: "da", why: "Te poți înscrie după primul an de facultate, oriunde ai studia în UE. Nu acoperă o licență întreagă, ci 3–12 luni." }) },
  { id: "de-deutschland", country: "DE", name: "Deutschlandstipendium", amount: "300 €/lună", who: "Studenți cu rezultate foarte bune, inclusiv internaționali", url: "https://www.deutschlandstipendium.de",
    rule: S => ({ ok: "da", why: "Nu contează cetățenia: aplici la universitatea la care ești înmatriculat, pe criterii de merit și implicare." }) },
  { id: "de-daad", country: "DE", name: "Burse DAAD", amount: "variabil", who: "Mai ales masteranzi și doctoranzi", url: "https://www.daad.de/en/",
    rule: S => ({ ok: "nu", why: "Pentru licență, DAAD oferă în principal cursuri de vară de limbă, nu burse pentru toată licența." }) },
  { id: "de-bafog", country: "DE", name: "BAföG (sprijin de stat german)", amount: "până la ~990 €/lună (jumătate grant, jumătate împrumut)", who: "Cetățeni UE cu ședere sau statut de lucrător în Germania", url: "https://www.bafög.de",
    rule: S => ({ ok: "poate", why: "Ca cetățean UE, primești BAföG doar în anumite condiții, de exemplu după 5 ani de ședere sau dacă un părinte lucrează în Germania." }) },
  { id: "nl-duo-loan", country: "NL", name: "Împrumut DUO pentru taxa de școlarizare (collegegeldkrediet)", amount: "acoperă taxa legală", who: "Cetățenii UE la prima licență în Olanda", url: "https://duo.nl/particulier/international-student/",
    rule: S => ({ ok: "da", why: "Ești cetățean UE, deci poți împrumuta taxa de la statul olandez, cu dobândă mică și rambursare după studii." }) },
  { id: "nl-studiefin", country: "NL", name: "Studiefinanciering (bursă și împrumut pentru trai)", amount: "variabil", who: "Cetățeni UE care lucrează cel puțin 56 de ore pe lună în Olanda", url: "https://duo.nl/particulier/international-student/",
    rule: S => ({ ok: "poate", why: "O primești dacă ai un job de cel puțin 56 de ore pe lună sau drept de ședere permanentă." }) },
  { id: "nl-holland", country: "NL", name: "Holland Scholarship", amount: "5.000 € o singură dată", who: "Studenți din afara SEE", url: "https://www.studyinnl.org",
    rule: S => ({ ok: "nu", why: "Este doar pentru studenții din afara Spațiului Economic European; cetățenii români nu sunt eligibili." }) },
  { id: "es-mec", country: "ES", name: "Becas del Ministerio de Educación (MEC)", amount: "taxa + o sumă fixă + bani pentru trai", who: "Studenți din UE cu rezidență în Spania", url: "https://www.becaseducacion.gob.es",
    rule: S => ({ ok: "poate", why: "Cetățenii UE pot aplica, dar de regulă se cere rezidență în Spania (de exemplu, familia să locuiască acolo)." }) },
  { id: "it-dsu", country: "IT", name: "Burse regionale DSU (ER.GO, DiSCo, ESU etc.)", amount: "scutire de taxă + cazare + până la câteva mii €/an", who: "Studenți din UE, în funcție de venitul familiei", url: "https://www.universitaly.it",
    rule: S => ({ ok: "poate", why: "Ești eligibil(ă) ca cetățean UE dacă venitul familiei (ISEE echivalent) e sub prag. După primul an trebuie să ai un număr minim de credite." }) },
  { id: "fr-crous", country: "FR", name: "Bourse sur critères sociaux (CROUS) + ajutor de chirie APL", amount: "~1.500–6.300 €/an (bursa) + APL lunar", who: "Studenți din UE cu legătură cu Franța; APL pentru toți studenții cu ședere legală", url: "https://www.messervices.etudiant.gouv.fr",
    rule: S => ({ ok: "poate", why: "APL o primești aproape sigur. Bursa CROUS o primești doar dacă un părinte lucrează în Franța sau după o perioadă de ședere." }) },
  { id: "dk-su", country: "DK", name: "SU (sprijinul de stat danez)", amount: "~6.000 DKK/lună înainte de impozit", who: "Cetățeni UE cu statut de lucrător în Danemarca", url: "https://www.su.dk/english",
    rule: S => ({ ok: "poate", why: "O primești dacă ai un job de regulă de cel puțin 10–12 ore pe săptămână pe toată durata studiilor." }) },
  { id: "at-beihilfe", country: "AT", name: "Studienbeihilfe", amount: "variabil, în funcție de venit", who: "Cetățeni UE cu ședere sau statut de lucrător în Austria", url: "https://www.stipendium.at",
    rule: S => ({ ok: "poate", why: "Pentru cetățenii UE se cer, de regulă, statut de lucrător sau mai mulți ani de ședere în Austria." }) },
  { id: "ie-freefees", country: "IE", name: "Free Fees Initiative", amount: "taxa de școlarizare plătită de stat", who: "Cetățeni UE care au locuit în UE cel puțin 3 din ultimii 5 ani", url: "https://www.cao.ie",
    rule: S => ({ ok: "da", why: "Ai locuit în România, deci în UE: statul irlandez îți plătește taxa; rămâne contribuția de 2.500 €/an." }) },
  { id: "ie-susi", country: "IE", name: "Grantul SUSI", amount: "contribuția studențească + bani pentru trai", who: "Studenți cu rezidență în Irlanda", url: "https://susi.ie",
    rule: S => ({ ok: "nu", why: "Cere de regulă rezidență în Irlanda în anii dinaintea studiilor, deci nu se aplică elevilor care pleacă direct din România." }) },
  { id: "us-needblind", country: "US", name: "Ajutor financiar complet: MIT, Harvard, Yale, Princeton, Amherst, Dartmouth", amount: "până la 100% din cost", who: "Studenți internaționali admiși, în funcție de venitul familiei", url: "https://mitadmissions.org/afford/",
    rule: S => ({ ok: "da", why: "Aceste universități nu țin cont de venit la admitere și acoperă integral nevoia financiară demonstrată, inclusiv pentru internaționali. Admiterea însă e extrem de competitivă." }) },
  { id: "us-ncaa", country: "US", name: "Burse sportive NCAA", amount: "parțial sau integral", who: "Sportivi de performanță", url: "https://www.ncaa.org",
    rule: S => S.subjects.includes("sport") || S.profile === "sport" ? { ok: "da", why: "Ai profil sportiv: antrenorii universităților americane recrutează sportivi internaționali și oferă burse." }
      : { ok: "nu", why: "Se adresează sportivilor de performanță." } },
  { id: "ca-pearson", country: "CA", name: "Lester B. Pearson International Scholarship (University of Toronto)", amount: "taxă + trai, 4 ani", who: "Internaționali excepționali, nominalizați de liceu", url: "https://future.utoronto.ca/pearson/",
    rule: S => ({ ok: "poate", why: "Ai nevoie de note de top, activități remarcabile și nominalizare din partea liceului. Termenul e în toamnă." }) },
  { id: "ca-ubc-imes", country: "CA", name: "International Major Entrance Scholarship (UBC)", amount: "parțial, pe toată durata studiilor", who: "Internaționali cu rezultate foarte bune", url: "https://you.ubc.ca/financial-planning/scholarships-awards-international-students/",
    rule: S => ({ ok: "poate", why: "Ești luat(ă) în calcul automat dacă ai rezultate foarte bune și implicare." }) },
  { id: "gb-uni", country: "GB", name: "Burse ale universităților britanice pentru internaționali", amount: "~1.000–10.000 £/an", who: "Studenți internaționali cu rezultate foarte bune", url: "https://www.ucas.com/finance/scholarships-grants-and-bursaries",
    rule: S => ({ ok: "poate", why: "Sunt puține și competitive; acoperă de regulă doar o parte din taxă." }) },
  { id: "ch-none", country: "CH", name: "Burse pentru licență în Elveția", amount: "rare", who: "Studenți străini", url: "https://ethz.ch/en/studies/financial.html",
    rule: S => ({ ok: "nu", why: "Bursele ETH și EPFL sunt mai ales pentru master; la licență, bugetul trebuie să acopere traiul, care e foarte scump." }) }
];

/* ───────── Calendar de termene (ciclul pentru intrarea la facultate în toamna lui 2027) ─────────
   Pentru elevii de clasa a XI-a, aplicația adaugă un an la toate datele. */
const TIMELINE = {
  ALL: [
    { d: "2026-12-15", t: "Alege 5–10 programe și salvează-le în „Lista mea” din UniFinder." },
    { d: "2027-06-15", t: "Bacalaureatul (sesiunea iunie–iulie); diploma o primești de regulă în august." }
  ],
  RO: [
    { d: "2026-12-15", t: "Politehnica București deschide admiterea anticipată (până în iunie)." },
    { d: "2027-03-01", t: "Începe pregătirea intensă pentru examenele de admitere (grile, culegeri)." },
    { d: "2027-07-10", t: "Înscrieri la facultățile din România, sesiunea I (iulie)." },
    { d: "2027-07-25", t: "Examenele de admitere la Medicină și Drept (de regulă a doua jumătate a lunii iulie)." },
    { d: "2027-09-05", t: "Sesiunea a II-a de admitere pentru locurile rămase libere." }
  ],
  NL: [
    { d: "2027-01-15", t: "Olanda: termen Studielink pentru programele numerus fixus." },
    { d: "2027-05-01", t: "Olanda: termen Studielink pentru majoritatea programelor." }
  ],
  DE: [{ d: "2027-07-15", t: "Germania: termen de aplicare pentru semestrul de iarnă (uni-assist / hochschulstart)." }],
  ES: [
    { d: "2027-03-16", t: "Spania: se deschid înscrierile la probele PCE (UNEDasiss), până la sfârșitul lui aprilie." },
    { d: "2027-05-25", t: "Spania: probele PCE." },
    { d: "2027-06-20", t: "Spania: preînscrierea la universități (iunie–iulie)." }
  ],
  NO: [{ d: "2027-03-01", t: "Norvegia: termen Samordna opptak pentru candidații cu diplomă din străinătate." }],
  SE: [
    { d: "2026-10-16", t: "Suedia: se deschid aplicațiile pe universityadmissions.se." },
    { d: "2027-01-15", t: "Suedia: termen de aplicare pentru toamna lui 2027." },
    { d: "2027-02-01", t: "Suedia: termen pentru documente." }
  ],
  US: [
    { d: "2026-10-31", t: "SUA: ultimul SAT util pentru aplicațiile din noiembrie." },
    { d: "2026-11-01", t: "SUA: termen Early Action / Early Decision (Common App)." },
    { d: "2026-11-30", t: "SUA: termen University of California." },
    { d: "2027-01-01", t: "SUA: termen Regular Decision la multe universități (1–15 ianuarie)." },
    { d: "2027-05-01", t: "SUA: decizia finală și avansul la universitatea aleasă." }
  ],
  GB: [
    { d: "2026-10-15", t: "Marea Britanie: termen UCAS pentru Oxford, Cambridge și Medicină." },
    { d: "2027-01-13", t: "Marea Britanie: termen UCAS pentru celelalte programe." }
  ],
  IT: [
    { d: "2027-02-01", t: "Italia: încep rundele de aplicare pentru programele în engleză (verifică universitatea)." },
    { d: "2027-07-15", t: "Italia: aplică la bursa regională DSU (iulie–septembrie)." }
  ],
  FR: [
    { d: "2027-01-15", t: "Franța: începe înscrierea pe Parcoursup (aproximativ jumătatea lui ianuarie – jumătatea lui martie)." },
    { d: "2027-04-01", t: "Franța: termen pentru confirmarea dosarului Parcoursup (verifică data exactă)." }
  ],
  DK: [{ d: "2027-03-15", t: "Danemarca: termen optagelse.dk (ora 12:00)." }],
  AT: [
    { d: "2027-03-01", t: "Austria: înscrieri la testele de admitere (inclusiv MedAT)." },
    { d: "2027-09-05", t: "Austria: termen general de aplicare pentru semestrul de iarnă." }
  ],
  IE: [{ d: "2027-02-01", t: "Irlanda: termen CAO." }],
  CH: [{ d: "2027-04-30", t: "Elveția: termen de aplicare la ETH Zürich și EPFL (verifică)." }],
  CA: [
    { d: "2026-11-15", t: "Canada: termene pentru bursele mari (de exemplu Lester B. Pearson), noiembrie–decembrie." },
    { d: "2027-01-15", t: "Canada: termen de aplicare la Toronto, UBC și McGill." }
  ],
  EN: [{ d: "2026-12-10", t: "Programează IELTS / Cambridge C1 dacă încă nu ai certificat de engleză." }],
  FRLANG: [{ d: "2026-12-05", t: "Susține DELF B2 (franceză) înainte de Parcoursup." }]
};

SOURCES.push(
  ["UCAS – termene pentru intrarea în 2027", "https://www.ucas.com/events/2027-entry-deadline-for-the-universities-of-oxford-and-cambridge-and-most-courses-in-medicine-475536"],
  ["Imperial College – termene UCAS și teste", "https://www.imperial.ac.uk/study/apply/undergraduate/process/deadlines/"],
  ["University of Galway – contribuția studențească 2026/27", "https://universityofgalway.ie/student-fees/faqs/"],
  ["IamExpat – taxele ETH și EPFL pentru studenți străini", "https://www.iamexpat.ch/education/education-news/tuition-fees-internationals-eth-and-epfl-be-tripled-2025"],
  ["Politecnico di Milano – taxe pentru studenți cu venituri din străinătate", "https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/tuition-fees/students-with-income-and-property-abroad"],
  ["Service-public.fr – taxele de înscriere 2026–2027", "https://www.service-public.gouv.fr/particuliers/actualites/A17481"],
  ["CBS – termenul de 15 martie pentru diplome străine", "https://www.cbs.dk/en/news/foreign-upper-secondary-exam-application-deadline-15-march"],
  ["UMF „Iuliu Hațieganu” – Ghid de admitere 2026", "https://cdn.umfcluj.ro/uploads/2026/07/GHID-ADMITERE-2026.pdf"],
  ["Edupedu – Admitere 2026 la UTCN", "https://www.edupedu.ro/admitere-facultate-2026-la-utcn-mai-multe-locuri-la-buget-inscriere-simplificata-online-plus-cazare-gratuita-de-la-inteligenta-artificiala-si-automatica-la-arhitectura-p/"]
);
