/* UniFinder Global — baza de date
   Date colectate în octombrie 2026 din surse oficiale (regulamente și oferte de școlarizare 2026)
   și din presa de specialitate. Câmpul `verified` = true înseamnă cifre preluate direct din
   documentul oficial al universității pentru 2026. Pragurile (`cut`) sunt ESTIMĂRI UniFinder,
   pe o scară de 1–10, folosite doar pentru a calcula șansele orientative. */

const EUR_LEI = 5.1; // curs orientativ folosit pentru conversii

/* Steaguri SVG (emoji-urile de steag nu apar pe Windows) */
const FLAG_SVG = {
  RO: '<rect width="9" height="6" fill="#002B7F"/><rect x="3" width="3" height="6" fill="#FCD116"/><rect x="6" width="3" height="6" fill="#CE1126"/>',
  NL: '<rect width="9" height="6" fill="#21468B"/><rect width="9" height="4" fill="#fff"/><rect width="9" height="2" fill="#AE1C28"/>',
  DE: '<rect width="9" height="6" fill="#FFCE00"/><rect width="9" height="4" fill="#DD0000"/><rect width="9" height="2" fill="#000"/>',
  ES: '<rect width="9" height="6" fill="#AA151B"/><rect y="1.5" width="9" height="3" fill="#F1BF00"/>',
  NO: '<rect width="9" height="6" fill="#BA0C2F"/><rect x="2.25" width="1.5" height="6" fill="#fff"/><rect y="2.25" width="9" height="1.5" fill="#fff"/><rect x="2.6" width=".8" height="6" fill="#00205B"/><rect y="2.6" width="9" height=".8" fill="#00205B"/>',
  SE: '<rect width="9" height="6" fill="#006AA7"/><rect x="2.5" width="1.1" height="6" fill="#FECC00"/><rect y="2.45" width="9" height="1.1" fill="#FECC00"/>',
  US: '<rect width="9" height="6" fill="#fff"/>' + [0, 2, 4, 6, 8, 10, 12].map(i => `<rect y="${(i * 6 / 13).toFixed(3)}" width="9" height="0.462" fill="#B22234"/>`).join("") + '<rect width="3.8" height="3.23" fill="#3C3B6E"/>'
};
const flag = code => `<svg class="flag" viewBox="0 0 9 6" aria-hidden="true">${FLAG_SVG[code]}</svg>`;

const PROFILES = [
  { id: "mateinfo", label: "Real – Matematică-Informatică", icon: "∑" },
  { id: "stnat", label: "Real – Științe ale Naturii", icon: "⚗" },
  { id: "filologie", label: "Uman – Filologie", icon: "✎" },
  { id: "stsoc", label: "Uman – Științe Sociale", icon: "◎" },
  { id: "tehnologic", label: "Tehnologic", icon: "⚙" },
  { id: "arte", label: "Vocațional – Arte / Arhitectură / Muzică", icon: "✦" },
  { id: "sport", label: "Vocațional – Sportiv", icon: "◐" },
  { id: "pedagogic", label: "Vocațional – Pedagogic", icon: "❀" },
  { id: "teologic", label: "Vocațional – Teologic", icon: "✚" }
];

const SUBJECTS = [
  { id: "mate", label: "Matematică" },
  { id: "info", label: "Informatică" },
  { id: "fizica", label: "Fizică" },
  { id: "chimie", label: "Chimie" },
  { id: "bio", label: "Biologie" },
  { id: "romana", label: "Limba română / Literatură" },
  { id: "engleza", label: "Limba engleză" },
  { id: "limbi", label: "Alte limbi străine" },
  { id: "istorie", label: "Istorie" },
  { id: "geografie", label: "Geografie" },
  { id: "economie", label: "Economie / Antreprenoriat" },
  { id: "psiho", label: "Psihologie / Filosofie / Logică" },
  { id: "arte", label: "Desen / Arte vizuale" },
  { id: "muzica", label: "Muzică" },
  { id: "sport", label: "Sport" }
];

/* Domenii: ponderi pe materii (subj) și profiluri (prof) pentru motorul de sugestii */
const DOMAINS = [
  { id: "it", label: "Informatică & IT", desc: "Programare, inteligență artificială, securitate cibernetică, date.",
    subj: { info: 3, mate: 2.5, fizica: 0.8, engleza: 0.5 }, prof: { mateinfo: 3, tehnologic: 1.5, stnat: 1 } },
  { id: "eng", label: "Inginerie & Tehnologie", desc: "Mecanică, electronică, aerospațială, robotică, energie.",
    subj: { fizica: 3, mate: 2.5, info: 1, chimie: 0.5 }, prof: { mateinfo: 2.5, tehnologic: 3, stnat: 1.5 } },
  { id: "med", label: "Medicină & Sănătate", desc: "Medicină generală, stomatologie, farmacie, kinetoterapie.",
    subj: { bio: 3, chimie: 2.5, fizica: 0.8, psiho: 0.4 }, prof: { stnat: 3, mateinfo: 1 } },
  { id: "sci", label: "Științe exacte", desc: "Matematică, fizică, chimie — cercetare și aplicații.",
    subj: { mate: 2, fizica: 2, chimie: 2, info: 0.8 }, prof: { mateinfo: 2.5, stnat: 2.5 } },
  { id: "bio", label: "Biologie & Mediu", desc: "Biologie, biochimie, ecologie, biotehnologii.",
    subj: { bio: 3, chimie: 2, geografie: 1 }, prof: { stnat: 3, mateinfo: 0.5 } },
  { id: "econ", label: "Economie & Business", desc: "Management, marketing, finanțe, afaceri internaționale.",
    subj: { economie: 3, mate: 1.5, engleza: 1, geografie: 0.5 }, prof: { stsoc: 2, mateinfo: 1.5, tehnologic: 1.5, stnat: 0.8, filologie: 0.5 } },
  { id: "law", label: "Drept", desc: "Drept, drept european și internațional.",
    subj: { romana: 2, istorie: 2, psiho: 1.5, economie: 1 }, prof: { stsoc: 3, filologie: 2.5 } },
  { id: "psy", label: "Psihologie", desc: "Psihologie, științe cognitive, consiliere.",
    subj: { psiho: 3, bio: 1.2, romana: 0.8, engleza: 0.5 }, prof: { stsoc: 3, filologie: 1.5, stnat: 1.5, pedagogic: 1 } },
  { id: "pol", label: "Științe politice & Relații internaționale", desc: "Politică, diplomație, studii europene, securitate.",
    subj: { istorie: 2.5, geografie: 1.5, engleza: 1.5, limbi: 1, psiho: 1 }, prof: { stsoc: 3, filologie: 2 } },
  { id: "comm", label: "Comunicare & Jurnalism", desc: "Jurnalism, PR, publicitate, media digitală.",
    subj: { romana: 3, engleza: 1.5, arte: 0.8, psiho: 0.6 }, prof: { filologie: 3, stsoc: 2 } },
  { id: "lang", label: "Limbi străine & Traduceri", desc: "Filologie, limbi moderne aplicate, traducere și interpretare.",
    subj: { engleza: 3, limbi: 3, romana: 1.5 }, prof: { filologie: 3, stsoc: 1 } },
  { id: "hum", label: "Istorie, Filosofie & Științe umaniste", desc: "Istorie, filosofie, studii culturale, geografie umană.",
    subj: { istorie: 3, psiho: 2, romana: 1.5, geografie: 1.5 }, prof: { stsoc: 2.5, filologie: 2.5, teologic: 1.5 } },
  { id: "soc", label: "Sociologie & Asistență socială", desc: "Sociologie, resurse umane, asistență socială.",
    subj: { psiho: 2, istorie: 1, economie: 1, romana: 1 }, prof: { stsoc: 3, filologie: 1.5, teologic: 1.5 } },
  { id: "arch", label: "Arhitectură & Design", desc: "Arhitectură, urbanism, design de interacțiune și de jocuri.",
    subj: { arte: 3, mate: 1.5, fizica: 0.8, info: 0.6 }, prof: { arte: 3, mateinfo: 1.2 } },
  { id: "arts", label: "Arte & Muzică", desc: "Arte vizuale, muzică, artă sacră.",
    subj: { arte: 3, muzica: 3 }, prof: { arte: 3, teologic: 1 } },
  { id: "edu", label: "Educație & Pedagogie", desc: "Învățământ primar și preșcolar, pedagogie.",
    subj: { romana: 1.5, psiho: 2, arte: 0.8, muzica: 0.8 }, prof: { pedagogic: 3, stsoc: 1.5, filologie: 1.5 } },
  { id: "sport", label: "Sport & Kinetoterapie", desc: "Educație fizică, antrenorat, kinetoterapie.",
    subj: { sport: 3, bio: 1 }, prof: { sport: 3 } }
];

const COUNTRIES = {
  RO: { name: "România", flag: "🇷🇴", lang: "ro", living: "450–750 €/lună (București și Cluj spre limita de sus)",
    portal: { label: "Platformele de admitere ale universităților", url: "https://admitere.unibuc.ro" } },
  NL: { name: "Olanda", flag: "🇳🇱", lang: "en", living: "1.100–1.500 €/lună (chiria e cea mai mare cheltuială)",
    portal: { label: "Studielink (înscriere centralizată)", url: "https://www.studielink.nl" } },
  DE: { name: "Germania", flag: "🇩🇪", lang: "de", living: "950–1.300 €/lună (München și Hamburg mai scumpe)",
    portal: { label: "uni-assist / hochschulstart", url: "https://www.uni-assist.de/en/" } },
  ES: { name: "Spania", flag: "🇪🇸", lang: "es", living: "800–1.200 €/lună (Madrid și Barcelona mai scumpe)",
    portal: { label: "UNEDasiss (acreditare + PCE)", url: "https://unedasiss.uned.es" } },
  NO: { name: "Norvegia", flag: "🇳🇴", lang: "no", living: "1.300–1.700 €/lună",
    portal: { label: "Samordna opptak", url: "https://www.samordnaopptak.no/info/english/" } },
  SE: { name: "Suedia", flag: "🇸🇪", lang: "sv", living: "1.000–1.300 €/lună",
    portal: { label: "University Admissions in Sweden", url: "https://www.universityadmissions.se" } },
  US: { name: "SUA", flag: "🇺🇸", lang: "en", living: "1.400–2.300 €/lună (cămin + masă; mai scump în California)",
    portal: { label: "Common App / UC Application", url: "https://www.commonapp.org" } }
};

/* Cercetare aprofundată pe țări: sistem de admitere, recunoașterea bacului, burse, termene */
const COUNTRY_RESEARCH = {
  RO: {
    system: "Admiterea se face pe facultate și program. Există trei forme: <b>concurs de dosare</b> (media de bacalaureat, uneori combinată cu note din liceu sau cu note la anumite probe de bac), <b>examen scris</b> (de regulă test-grilă: Medicină, Drept, Informatică) și <b>probe vocaționale</b> (desen la Arhitectură, probe sportive, interviu la Teologie). Fiecare program are locuri <b>la buget</b> (fără taxă de școlarizare) și locuri <b>cu taxă</b>; ierarhizarea se face descrescător după media de admitere.",
    recognition: "Diploma de bacalaureat românească este obligatorie. Olimpicii (mai ales cei cu premii la etapele naționale sau internaționale) pot fi admiși fără concurs sau primesc bonificații la multe facultăți.",
    language: "Programele în limba română nu cer certificat de limbă. Pentru programele în engleză/franceză/germană se dă un test de limbă eliminatoriu, iar certificatele Cambridge, IELTS sau TOEFL ori un liceu bilingv te scutesc de el (ex. Administrarea afacerilor în engleză, UB 2026).",
    fees: "Locurile la buget sunt gratuite (plătești doar taxa de înscriere, ~125–200 lei). Taxele anuale în 2026–2027: Drept UB 8.000 lei, Informatică UAIC 5.000 lei, ASE între ~5.500 și 10.000 lei, Medicină și Stomatologie UMF „Carol Davila” 19.000 lei.",
    scholarships: [
      "<b>Burse de performanță și de merit</b>: se acordă din fondul de burse al fiecărei universități, după rezultatele din semestrul anterior (în anul I, după media de admitere). Cuantumul îl stabilește universitatea; de exemplu, un proiect al TUIASI din 2026 dă între 1.000 și 1.350 lei/lună, în funcție de medie.",
      "<b>Burse sociale</b>: pentru studenții cu venituri mici. În 2026, peste 39.000 de studenți primesc 925 lei/lună printr-un proiect național de reducere a abandonului universitar (ianuarie–iulie).",
      "<b>Granturi pentru locurile cu taxă</b>: în 2026, Politehnica București poate acorda granturi de școlarizare din bugetul propriu studenților admiși cu taxă, în limita locurilor stabilite.",
      "<b>Olimpici internaționali</b>: au drept de admitere fără concurs și burse speciale (HG 1004/2002).",
      "<b>Locuri cu alocare distinctă</b>: absolvenții de licee din mediul rural, romii, tinerii din sistemul de protecție socială și sportivii de performanță au locuri la buget rezervate."
    ],
    deadlines: "Sesiunea I: iulie (examenele la Medicină și Drept se țin în a doua jumătate a lunii). Sesiunea a II-a: septembrie, pentru locurile rămase libere. Politehnica București are și o <b>admitere anticipată</b>, cu înscrieri din decembrie până în iunie.",
    tip: "Înscrie-te la mai multe facultăți: taxele de înscriere sunt mici și le poți combina pe cele cu examen cu cele pe dosar."
  },
  NL: {
    system: "Te înscrii centralizat prin <b>Studielink</b>, apoi trimiți dosarul fiecărei universități. Majoritatea programelor sunt pe <b>dosar</b>: diploma de bacalaureat, cerințele de materii (de exemplu, profil Mate-Info sau Științe ale Naturii pentru Inginerie, Informatică, Medicină sau Econometrie) și un certificat de engleză. Programele <b>numerus fixus</b> au locuri limitate și o selecție proprie: teste online, CV, scrisoare de motivație, uneori un interviu.",
    recognition: "Diploma de bacalaureat românească este echivalată cu diploma preuniversitară olandeză (VWO). La Universitatea din Groningen, Psihologia, Dreptul, Sociologia și Filosofia nu au cerințe de materii. Ingineria, Informatica, Medicina și Econometria cer profilul Mate-Info sau Științe ale Naturii (sau o evaluare a nivelului la matematică).",
    language: "Programele în engleză cer de obicei IELTS Academic 6.5 (cel puțin 6.0 la fiecare probă), TOEFL iBT ~90 sau Cambridge C1 Advanced/C2 Proficiency cu un scor minim (de regulă 176–185).",
    fees: "Taxa legală pentru cetățenii UE în 2026–2027: <b>2.694 €/an</b> la toate universitățile publice (pentru prima licență). Pentru studenții din afara UE taxele sunt mult mai mari (de exemplu, 34.700 € la UvA).",
    scholarships: [
      "<b>Collegegeldkrediet (DUO)</b>: cetățenii UE pot lua un împrumut de la stat pentru taxa de școlarizare, cu dobândă mică și rambursare după absolvire.",
      "<b>Studiefinanciering</b>: bursă și împrumut pentru traiul zilnic, accesibile cetățenilor UE care lucrează cel puțin 56 de ore pe lună în Olanda sau care au drept de ședere permanentă.",
      "Bursele de excelență ale universităților (de exemplu, Holland Scholarship) sunt în principal pentru studenții din afara SEE, deci verifică eligibilitatea înainte să aplici."
    ],
    deadlines: "Programele numerus fixus au termen pe <b>15 ianuarie</b>; majoritatea celorlalte au termen pe <b>1 mai</b> (unele universități au termene mai devreme). Anul universitar începe la sfârșitul lui august sau începutul lui septembrie.",
    tip: "Aplică la programele numerus fixus încă din clasa a XII-a, în decembrie–ianuarie. Admiterea poate fi condiționată de diploma de bac pe care o iei în vară."
  },
  DE: {
    system: "Te înscrii direct la universitate, prin <b>uni-assist</b> sau prin <b>hochschulstart</b> (Medicină, Farmacie, Stomatologie). Programele fără <i>numerus clausus</i> (NC) acceptă toți candidații eligibili. La programele cu NC, candidații sunt ierarhizați după nota convertită. Unele universități au proceduri proprii; de exemplu, TUM folosește <i>Eignungsfeststellungsverfahren</i>: note, scrisoare de motivație și uneori interviu.",
    recognition: "Ca cetățean UE, cu diploma de bacalaureat poți candida de obicei direct la licență. Nota se convertește pe scala germană (1,0 = cel mai bine) cu „formula bavareză”. Confirmă statutul diplomei în baza de date <b>anabin</b> sau la universitate.",
    language: "Majoritatea programelor de licență se predau în germană și cer nivelul <b>C1</b>: DSH-2, TestDaF 4×4, Goethe C1 sau DSD II, pe care îl poți susține chiar la liceu în România. Programele de licență în engleză sunt puține și se găsesc mai ales la universitățile de științe aplicate (Hochschulen).",
    fees: "Universitățile publice <b>nu au taxe de școlarizare</b> pentru cetățenii UE. Se plătește doar o contribuție semestrială de aproximativ 150–400 €, care include de obicei abonamentul la transportul public. Baden-Württemberg cere taxe doar studenților din afara UE.",
    scholarships: [
      "<b>Deutschlandstipendium</b>: 300 €/lună pe criterii de merit, deschisă și studenților internaționali, la universitatea la care ești înmatriculat.",
      "<b>BAföG</b>: sprijin de stat accesibil cetățenilor UE doar în anumite condiții (de exemplu, după 5 ani de ședere sau cu statut de lucrător).",
      "Fundațiile germane (Studienstiftung, fundații politice sau religioase) oferă burse după primul an, pe criterii de excelență și implicare.",
      "Bursele DAAD sunt mai ales pentru master și doctorat, dar există și cursuri de vară de limbă pentru elevi și studenți."
    ],
    deadlines: "Pentru semestrul de iarnă (octombrie), termenul este de regulă <b>15 iulie</b>. Unele programe au termene mai devreme, așa că verifică pagina fiecărei universități.",
    tip: "Dacă ești la un liceu cu predare intensivă în germană, susține DSD II (C1): îți deschide practic toate programele de licență predate în germană, fără taxe."
  },
  ES: {
    system: "Ca absolvent dintr-un sistem UE, ceri la <b>UNEDasiss</b> acreditarea diplomei de bac (nota de acces, maximum 10). Poți susține opțional probele <b>PCE</b> (Pruebas de Competencias Específicas) ca să urci nota de admitere până la <b>14</b>. Formula este aproximativ nota UNEDasiss + 0,2 × cele mai bune două probe PCE relevante pentru program. Apoi faci <i>preinscripción</i> în regiunea sau la universitatea dorită, iar ierarhizarea se face după nota de admitere.",
    recognition: "Bacalaureatul românesc dă acces direct, iar nota se calculează prin UNEDasiss. Programele foarte căutate, ca Medicina, cer în practică note de admitere de peste 12–13 din 14, deci probele PCE sunt esențiale.",
    language: "Majoritatea programelor se predau în spaniolă (unele în catalană, în Catalonia), iar universitățile recomandă nivelul <b>B2</b> (DELE). Există și programe în engleză, de exemplu la Pompeu Fabra și la Carlos III.",
    fees: "Universitățile publice taxează pe credit, după regiune: aproximativ 700–2.500 €/an pentru 60 de credite (o licență are 240 de credite). Taxa de examen PCE este de ~80–120 € pe disciplină.",
    scholarships: [
      "<b>Becas del Ministerio de Educación</b> (MEC): burse de stat pentru taxe și trai, la care au acces și cetățenii UE care au rezidență în Spania.",
      "Burse regionale de excelență (de exemplu, Comunidad de Madrid) și burse proprii ale universităților; unele scutesc de taxe studenții cu note foarte mari.",
      "Matricula de honor (note maxime) poate aduce scutirea de taxă pentru materia respectivă în anul următor."
    ],
    deadlines: "Înscrierea la PCE: martie–aprilie pentru sesiunea mai/iunie (în 2026: 16 martie – 28 aprilie) sau iulie pentru sesiunea din septembrie. Preînscrierea la universități are loc în iunie–iulie.",
    tip: "Alege probele PCE după ponderea pe care o au pentru programul țintă (de exemplu, Biologie și Chimie pentru Medicină) și susține-le în mai–iunie."
  },
  NO: {
    system: "Te înscrii centralizat prin <b>Samordna opptak</b>, unde candidații sunt ierarhizați după puncte calculate din note. Universitățile publice nu au examene de admitere (cu câteva excepții la programele artistice).",
    recognition: "Bacalaureatul românesc te face eligibil, în condițiile listei GSU (cerințe de limbă engleză și, pentru unele programe, de matematică sau științe). Verifică lista GSU pentru România pe site-ul Samordna opptak.",
    language: "Aproape toate programele de licență se predau în <b>norvegiană</b> și cer o dovadă a nivelului (Bergenstest sau echivalent, ~B2). Programele de licență în engleză sunt rare, mai frecvente fiind la master.",
    fees: "Universitățile publice <b>nu au taxe de școlarizare</b> pentru cetățenii UE/SEE. Plătești doar o taxă semestrială de ~600–900 NOK. Din toamna lui 2023, studenții din afara UE/SEE plătesc taxe.",
    scholarships: [
      "Nu există taxe de școlarizare, deci provocarea principală este costul vieții, foarte ridicat.",
      "<b>Lånekassen</b> (împrumut și bursă de stat) este accesibil cetățenilor UE doar dacă au statut de lucrător în Norvegia sau rezidență permanentă.",
      "Mulți studenți lucrează cu jumătate de normă (legal până la ~20 de ore pe săptămână în timpul semestrului)."
    ],
    deadlines: "Candidații cu studii din străinătate au de regulă termen pe <b>1 martie</b> (alții pe 15 aprilie). Verifică întotdeauna data exactă pe samordnaopptak.no.",
    tip: "Dacă vrei să studiezi în Norvegia, începe norvegiana încă din clasa a XI-a: fără nivelul B2, alegerile tale de licență sunt foarte limitate."
  },
  SE: {
    system: "Te înscrii centralizat pe <b>universityadmissions.se</b> (până la 4 programe în ordinea preferințelor). Candidații sunt ierarhizați pe grupuri de selecție, după note convertite. Candidații care știu suedeză pot intra și prin testul <i>högskoleprovet</i>.",
    recognition: "Bacalaureatul românesc îndeplinește cerințele generale, iar notele sunt convertite de UHR. Programele de inginerie și științe au cerințe specifice de matematică, fizică sau chimie (nivelul liceal suedez Matematik 3c/4).",
    language: "Programele în suedeză cer <b>Svenska 3</b> (~B2). Pentru cele în engleză se cere echivalentul English 6: IELTS 6.5 (cel puțin 5.5 la fiecare probă), TOEFL 90 sau Cambridge C1 Advanced.",
    fees: "Universitățile publice <b>nu au taxe de școlarizare</b> pentru cetățenii UE/SEE, iar taxa de aplicare de 900 SEK se aplică doar candidaților din afara UE.",
    scholarships: [
      "Nu există taxe de școlarizare, deci bugetul tău trebuie să acopere doar traiul.",
      "<b>CSN</b> (sprijin de stat) este accesibil cetățenilor UE care au statut de lucrător sau drept de ședere permanentă în Suedia.",
      "Unele universități au burse proprii, dar acestea sunt în principal pentru studenții care plătesc taxe (din afara UE)."
    ],
    deadlines: "Pentru toamna lui 2027, aplicațiile se depun între <b>16 octombrie 2026 și 15 ianuarie 2027</b>. Documentele se trimit până la începutul lui februarie.",
    tip: "Ai timp să aplici până pe 15 ianuarie chiar dacă abia ești în clasa a XII-a, pentru că admiterea e condiționată de diploma de bac."
  },
  US: {
    system: "Admiterea este <b>holistică</b>: universitatea se uită la tot dosarul, nu la o singură notă. Contează mediile din clasele IX–XII (foaia matricolă tradusă), eseurile (Personal Statement și eseuri suplimentare), 2–3 scrisori de recomandare de la profesori, activitățile extracurriculare, premiile și, la multe universități, scorul SAT/ACT. Aplici prin <b>Common App</b> (MIT are portal propriu, iar University of California are UC Application). La licență nu alegi de obicei facultatea din start: majorul se declară după 1–2 ani, cu excepția unor programe de inginerie.",
    recognition: "Universitățile americane nu cer echivalarea bacalaureatului. Trimiți foaia matricolă din liceu tradusă în engleză și, după absolvire, diploma de bac. Cererea se face de regulă <b>în toamna clasei a XII-a</b>, înainte de bac.",
    language: "Se cere un test de engleză: TOEFL iBT (de obicei 90–100+), IELTS 7.0+ sau Duolingo English Test (~120+). Unele universități acceptă și Cambridge C1/C2. <b>SAT/ACT</b>: MIT, Georgia Tech și Purdue îl cer, University of Michigan este test-optional, iar University of California nu îl ia în calcul (test-blind).",
    fees: "Universitățile publice americane taxează studenții internaționali ca pe cei din afara statului: aproximativ <b>30.000–65.000 $/an</b> doar pentru taxa de școlarizare, plus 15.000–25.000 $/an pentru cazare și masă. Cifrele sunt orientative; verifică „cost of attendance” pe site-ul fiecărei universități.",
    scholarships: [
      "<b>Ajutor financiar complet (need-based)</b>: câteva universități private, între care MIT, admit studenții internaționali fără să țină cont de venitul familiei și acoperă integral nevoia financiară demonstrată. Pentru o familie cu venit mediu din România, costul real poate ajunge foarte mic.",
      "<b>Universitățile publice</b> oferă puțin ajutor studenților internaționali: există burse de merit limitate (de exemplu, la Purdue sau Georgia Tech), dar majoritatea studenților plătesc integral.",
      "<b>Burse sportive (NCAA)</b> pentru sportivii de performanță și burse externe (de exemplu, Fulbright doar pentru master/doctorat).",
      "Statutul de student F-1 permite muncă doar în campus, maximum 20 de ore pe săptămână în timpul semestrului."
    ],
    deadlines: "<b>Early Action / Early Decision</b>: 1 noiembrie (unele universități, ca Georgia Tech, au și termene în octombrie). <b>University of California</b>: 30 noiembrie. <b>Regular Decision</b>: 1–15 ianuarie. Răspunsurile vin în decembrie (early) sau la sfârșitul lui martie, iar decizia finală se ia până pe 1 mai.",
    tip: "Începe din clasa a XI-a: SAT în primăvara clasei a XI-a sau în august–octombrie clasa a XII-a, TOEFL/IELTS vara, iar eseurile în vacanța de vară dinaintea clasei a XII-a. Aplică la un mix de universități: 2–3 foarte selective, 2–3 realiste, 1–2 sigure."
  }
};

/* Programe de studii.
   method: dosar | examen | mixt | vocational
   cut: { b: prag estimat buget, t: prag estimat taxă } pentru RO; { a: prag admitere } pentru străinătate
   lang: ro | en | de | es | no | sv
   reqProfile: profiluri cerute (dacă lipsește profilul, șansele scad și apare un avertisment)
   feeEUR: cost anual estimat pentru un student UE (taxa la locurile cu taxă, pentru RO) */
const PROGRAMS = [
  // ───────────────────────── ROMÂNIA ─────────────────────────
  { id: "udanubius-drept", country: "RO", city: "Galați", uni: "Universitatea Internațională „Danubius” din Galați", fac: "Facultatea de Drept și Administrație Publică (universitate privată)",
    program: "Drept", domains: ["law"], lang: "ro", method: "dosar",
    methodText: "Admitere pe bază de dosar (100% media de bacalaureat), conform metodologiei de admitere a Universității Internaționale „Danubius” din Galați.",
    places: { b: 0, t: 150, note: "Învățământ cu frecvență, 2026 (universitate privată)" }, verified: true,
    feeEUR: Math.round(4500 / EUR_LEI), feeText: "4.500 lei/an (taxa anunțată pentru 2026–2027)",
    cut: { b: 6.0, t: 6.0 }, focus: ["romana", "istorie", "psiho"], url: "https://admitere.univ-danubius.ro" },
 { id: "udanubius-finante", country: "RO", city: "Galați", uni: "Universitatea Internațională „Danubius” din Galați", fac: "Facultatea de Științe Economice și Administrarea Afacerilor (universitate privată)",
    program: "Finanțe și Bănci", domains: ["econ"], lang: "ro", method: "dosar",
    methodText: "Admitere pe bază de dosar (media examenului de bacalaureat), conform metodologiei de admitere a Universității Internaționale „Danubius” din Galați.",
    places: { b: 0, t: 100, note: "Învățământ cu frecvență, 2026 (universitate privată)" }, verified: true,
    feeEUR: Math.round(4500 / EUR_LEI), feeText: "4.500 lei/an (taxa anunțată pentru 2026–2027)",
    cut: { b: 6.0, t: 6.0 }, focus: ["mate", "economie"], url: "https://admitere.univ-danubius.ro" },

  { id: "udanubius-comunicare", country: "RO", city: "Galați", uni: "Universitatea Internațională „Danubius” din Galați", fac: "Facultatea de Comunicare și Relații Internaționale (universitate privată)",
    program: "Comunicare și Relații Publice", domains: ["comm"], lang: "ro", method: "dosar",
    methodText: "Admitere pe bază de dosar (media examenului de bacalaureat), conform metodologiei de admitere a Universității Internaționale „Danubius” din Galați.",
    places: { b: 0, t: 100, note: "Învățământ cu frecvență, 2026 (universitate privată)" }, verified: true,
    feeEUR: Math.round(4500 / EUR_LEI), feeText: "4.500 lei/an (taxa anunțată pentru 2026–2027)",
    cut: { b: 6.0, t: 6.0 }, focus: ["romana", "limbi", "psiho"], url: "https://admitere.univ-danubius.ro" },

  { id: "udanubius-psihologie", country: "RO", city: "Galați", uni: "Universitatea Internațională „Danubius” din Galați", fac: "Facultatea de Științe Comportamentale și Aplicate (universitate privată)",
    program: "Psihologie", domains: ["psiho"], lang: "ro", method: "dosar",
    methodText: "Admitere pe bază de dosar (media examenului de bacalaureat), conform metodologiei de admitere a Universității Internaționale „Danubius” din Galați.",
    places: { b: 0, t: 100, note: "Învățământ cu frecvență, 2026 (universitate privată)" }, verified: true,
    feeEUR: Math.round(4500 / EUR_LEI), feeText: "4.500 lei/an (taxa anunțată pentru 2026–2027)",
    cut: { b: 6.0, t: 6.0 }, focus: ["psiho", "romana"], url: "https://admitere.univ-danubius.ro" },
    { id: "ub-drept", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Drept",
    program: "Drept", domains: ["law"], lang: "ro", method: "examen",
    methodText: "Concurs scris tip grilă, cu 100 de întrebări de limba română, economie și gândire critică. Pragul de admitere este de minimum 50 de puncte. În 2026 au fost ~6 candidați pe loc, cea mai mare concurență din ultimii 20 de ani.",
    places: { b: 300, t: 300, note: "Învățământ cu frecvență, 2026. Mai sunt 400 de locuri cu taxă la ID." }, verified: true,
    feeEUR: Math.round(8000 / EUR_LEI), feeText: "8.000 lei/an (taxa anunțată pentru 2025–2026)",
    cut: { b: 9.1, t: 7.4 }, focus: ["romana", "economie", "psiho"], url: "https://drept.unibuc.ro" },

  { id: "ub-info", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Matematică și Informatică",
    program: "Informatică", domains: ["it"], lang: "ro", method: "examen",
    methodText: "Media de admitere = 20% media de bac + 80% N, unde N combină rezultatul la proba scrisă (matematică sau informatică) cu rezultatele la olimpiadele și concursurile de specialitate.",
    places: { b: 206, t: 44, note: "Învățământ cu frecvență, 2026" }, verified: true,
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare; verifică anexa de taxe UB)",
    cut: { b: 9.2, t: 8.0 }, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://fmi.unibuc.ro" },

  { id: "ub-info-en", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Matematică și Informatică",
    program: "Computer Science (în limba engleză)", domains: ["it"], lang: "en-ro", method: "examen",
    methodText: "Aceeași formulă ca la Informatică (20% bac + 80% probă scrisă și olimpiade). Programul se predă în engleză, deci ai nevoie de un nivel bun de engleză.",
    places: { b: 55, t: 5, note: "2026" }, verified: true,
    feeEUR: Math.round(6500 / EUR_LEI), feeText: "≈ 5.500–7.500 lei/an (estimare)",
    cut: { b: 9.4, t: 8.4 }, focus: ["mate", "info", "engleza"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://fmi.unibuc.ro" },

  { id: "ub-ti", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Matematică și Informatică",
    program: "Tehnologia Informației", domains: ["it", "eng"], lang: "ro", method: "examen",
    methodText: "20% media de bac + 80% N (proba scrisă și olimpiade). Concurența a fost de ~12 candidați pe loc (2025).",
    places: { b: 85, t: 15, note: "2026" }, verified: true,
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 9.4, t: 8.3 }, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://fmi.unibuc.ro" },

  { id: "ub-psi", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Psihologie și Științele Educației",
    program: "Psihologie", domains: ["psy"], lang: "ro", method: "examen",
    methodText: "Probă scrisă tip grilă de gândire critică, fără bibliografie. La egalitate departajează media de bac și apoi notele de la probele scrise ale bacului. Concurența a fost de 21–26 de candidați pe un loc la buget.",
    places: { b: 106, t: 192, note: "2026; separat, Psihologie – Științe cognitive: 42 buget / 76 taxă" }, verified: true,
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 9.5, t: 8.0 }, focus: ["psiho", "romana"], url: "https://fpse.unibuc.ro" },

  { id: "ub-aa", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Administrație și Afaceri",
    program: "Administrarea afacerilor", domains: ["econ"], lang: "ro", method: "dosar",
    methodText: "Concurs de dosare: 50% nota de la proba scrisă la Limba română (bac) + 50% nota de la o altă probă scrisă de bac, la alegere (Economie, Matematică, Istorie, Geografie etc.).",
    places: { b: 60, t: 140, note: "2026; varianta în engleză: 35 buget / 40 taxă" }, verified: true,
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 9.3, t: 7.3 }, focus: ["economie", "romana"], url: "https://faa.unibuc.ro" },

  { id: "ub-jurn", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Jurnalism și Științele Comunicării",
    program: "Jurnalism", domains: ["comm"], lang: "ro", method: "mixt",
    methodText: "Examen scris eliminatoriu (minimum 5), cu grilă de limba română, un subiect de creativitate sau narațiune și unul de argumentare. Media = 70% examen + 15% media de bac + 15% nota la Română (bac).",
    places: { b: 57, t: 71, note: "2026; Publicitate: 42 / 31; Comunicare și RP: 56 / 72" }, verified: true,
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 9.0, t: 6.8 }, focus: ["romana"], url: "https://fjsc.unibuc.ro" },

  { id: "ub-pol", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Științe Politice",
    program: "Științe politice (RO / EN / FR)", domains: ["pol"], lang: "ro", method: "dosar",
    methodText: "Un eseu original de maximum 4.000 de caractere pe o temă politică (evaluat admis/respins), apoi ierarhizare după media de bac.",
    places: { b: 60, t: 131, note: "2026, secția română; în engleză: 52 / 85; Relații internaționale (EN): 59 / 36" }, verified: true,
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 8.9, t: 6.5 }, focus: ["istorie", "engleza"], url: "https://fspub.unibuc.ro" },

  { id: "ub-rise", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Istorie",
    program: "Relații Internaționale și Studii Europene", domains: ["pol", "hum"], lang: "ro", method: "dosar",
    methodText: "Scrisoare de intenție (admis/respins), apoi ierarhizare după media de bacalaureat.",
    places: { b: 89, t: 60, note: "2026; Istorie: 123 / 125" }, verified: true,
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 9.3, t: 7.8 }, focus: ["istorie", "geografie", "limbi"], url: "https://istorie.unibuc.ro" },

  { id: "ub-ist", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Istorie / Filosofie",
    program: "Istorie sau Filosofie", domains: ["hum"], lang: "ro", method: "dosar",
    methodText: "Istorie: scrisoare de intenție + media de bac. Filosofie: 100% media de bac + un chestionar (admis/respins).",
    places: { b: 123, t: 125, note: "Istorie 2026; Filosofie: 105 / 75" }, verified: true,
    feeEUR: Math.round(5500 / EUR_LEI), feeText: "≈ 4.500–6.500 lei/an (estimare)",
    cut: { b: 8.2, t: 6.0 }, focus: ["istorie", "psiho"], url: "https://unibuc.ro" },

  { id: "ub-soc", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Sociologie și Asistență Socială",
    program: "Sociologie / Asistență socială", domains: ["soc"], lang: "ro", method: "dosar",
    methodText: "Eseu motivațional de 300–500 de cuvinte (admis/respins), apoi 50% nota la Română (bac) + 50% nota la o altă probă scrisă de bac, la alegere.",
    places: { b: 128, t: 272, note: "Sociologie 2026; Asistență socială: 113 / 237; Resurse umane: 58 / 142" }, verified: true,
    feeEUR: Math.round(5500 / EUR_LEI), feeText: "≈ 4.500–6.500 lei/an (estimare)",
    cut: { b: 8.6, t: 6.0 }, focus: ["psiho", "romana"], url: "https://sas.unibuc.ro" },

  { id: "ub-lma", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Limbi și Literaturi Străine",
    program: "Traducere și interpretare / Limbi moderne aplicate", domains: ["lang"], lang: "ro", method: "dosar",
    methodText: "Traducere: 50% nota la Română (bac) + 50% media din liceu la limba A aleasă. LMA: media de bac. La LMA concurența a fost de 32 de candidați pe un loc la buget, cea mai mare din UB.",
    places: { b: 79, t: 101, note: "Traducere și interpretare 2026; LMA: doar 20 la buget / 190 cu taxă" }, verified: true,
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 9.5, t: 7.8 }, focus: ["engleza", "limbi", "romana"], url: "https://lls.unibuc.ro" },

  { id: "ub-bio", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Biologie",
    program: "Biologie / Biochimie", domains: ["bio"], lang: "ro", method: "dosar",
    methodText: "Concurs de dosare pe baza mediei de bacalaureat.",
    places: { b: 80, t: 40, note: "Biologie 2026; Biochimie: 60 / 40" }, verified: true,
    feeEUR: Math.round(5500 / EUR_LEI), feeText: "≈ 4.500–6.500 lei/an (estimare)",
    cut: { b: 8.8, t: 6.3 }, focus: ["bio", "chimie"], url: "https://bio.unibuc.ro" },

  { id: "ub-chim", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Chimie",
    program: "Chimie / Chimie medicală", domains: ["sci", "bio"], lang: "ro", method: "dosar",
    methodText: "100% media de la examenul de bacalaureat (sesiunile din iulie și septembrie).",
    places: { b: 55, t: 19, note: "Chimie 2026; Chimie medicală: 35 / 14; Chimie farmaceutică: 25 / 24" }, verified: true,
    feeEUR: Math.round(5500 / EUR_LEI), feeText: "≈ 4.500–6.500 lei/an (estimare)",
    cut: { b: 8.0, t: 6.0 }, focus: ["chimie", "bio"], url: "https://chimie.unibuc.ro" },

  { id: "ub-ped", country: "RO", city: "București", uni: "Universitatea din București", fac: "Facultatea de Psihologie și Științele Educației",
    program: "Pedagogia învățământului primar (și preșcolar)", domains: ["edu"], lang: "ro", method: "mixt",
    methodText: "O probă eliminatorie de aptitudini (comunicare, citire la prima vedere, abilități artistice), fără bibliografie, apoi ierarhizare după media de bac.",
    places: { b: 50, t: 40, note: "București 2026; Pedagogie: 51 / 18" }, verified: true,
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.500–6.000 lei/an (estimare)",
    cut: { b: 8.7, t: 6.5 }, focus: ["romana", "psiho", "arte", "muzica"], url: "https://fpse.unibuc.ro" },

  { id: "upb-acs", country: "RO", city: "București", uni: "Universitatea Națională de Știință și Tehnologie POLITEHNICA București", fac: "Facultatea de Automatică și Calculatoare",
    program: "Calculatoare și Tehnologia Informației", domains: ["it", "eng"], lang: "ro", method: "examen",
    methodText: "Admitere în 3 sesiuni: anticipată (din decembrie), iulie și completare. Forma concursului (dosar, probe scrise sau mixt) este stabilită pe domeniu în Regulamentul UNSTPB 2026; la Calculatoare se dau probe scrise la disciplinele de profil. Media minimă de admitere este 5,00, iar taxa de înscriere 125 lei.",
    places: { b: 267, t: 170, note: "2026 (fără locurile pentru SRI, STS, MApN și SPP); Automatică și informatică aplicată: 244 / 115" }, verified: true,
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare). Admișii la taxă pot primi granturi de școlarizare de la UNSTPB.",
    cut: { b: 9.3, t: 8.0 }, focus: ["mate", "info", "fizica"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://admitere.pub.ro" },

  { id: "upb-etti", country: "RO", city: "București", uni: "POLITEHNICA București", fac: "Facultatea de Electronică, Telecomunicații și Tehnologia Informației",
    program: "Electronică, telecomunicații și tehnologii informaționale", domains: ["eng", "it"], lang: "ro", method: "examen",
    methodText: "Concurs conform Regulamentului UNSTPB 2026: sesiune anticipată, apoi iulie, apoi completare. Media minimă de admitere este 5,00.",
    places: { b: 410, t: 125, note: "2026; programul în engleză: 95 / 15" }, verified: true,
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare); granturi de școlarizare UNSTPB",
    cut: { b: 8.4, t: 6.5 }, focus: ["mate", "fizica", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://etti.upb.ro" },

  { id: "upb-aero", country: "RO", city: "București", uni: "POLITEHNICA București", fac: "Facultatea de Inginerie Aerospațială",
    program: "Inginerie aerospațială", domains: ["eng"], lang: "ro", method: "examen",
    methodText: "Concurs conform Regulamentului UNSTPB 2026, cu probe la discipline de profil (matematică/fizică) sau pe dosar, în funcție de sesiune.",
    places: { b: 190, t: 30, note: "2026; programul în engleză: 30 / 10" }, verified: true,
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 8.5, t: 6.5 }, focus: ["mate", "fizica"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://aero.upb.ro" },

  { id: "upb-robot", country: "RO", city: "București", uni: "POLITEHNICA București", fac: "Facultatea de Inginerie Industrială și Robotică",
    program: "Mecatronică și robotică", domains: ["eng"], lang: "ro", method: "examen",
    methodText: "Concurs conform Regulamentului UNSTPB 2026. Robotica a fost una dintre cele mai căutate specializări în 2026, cu aproape 10 candidați pe loc.",
    places: { b: 144, t: 40, note: "2026 (IIR); la Inginerie Mecanică și Mecatronică: 110 / 10" }, verified: true,
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 9.0, t: 7.2 }, focus: ["mate", "fizica", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://admitere.pub.ro" },

  { id: "upb-energ", country: "RO", city: "București", uni: "POLITEHNICA București", fac: "Facultatea de Energetică",
    program: "Inginerie energetică", domains: ["eng"], lang: "ro", method: "dosar",
    methodText: "Facultatea a avut și locuri prin admitere anticipată fără concurs scris (pe baza rezultatelor școlare), cu înscriere din decembrie până în iunie.",
    places: { b: 420, t: 100, note: "2026" }, verified: true,
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 7.5, t: 5.8 }, focus: ["fizica", "mate"], url: "https://energ.upb.ro" },

  { id: "upb-bio", country: "RO", city: "București", uni: "POLITEHNICA București", fac: "Facultatea de Inginerie Medicală",
    program: "Bioinginerie", domains: ["eng", "med", "bio"], lang: "ro", method: "examen",
    methodText: "Concurs conform Regulamentului UNSTPB 2026.",
    places: { b: 175, t: 70, note: "2026" }, verified: true,
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 8.6, t: 6.8 }, focus: ["bio", "fizica", "mate", "chimie"], url: "https://admitere.pub.ro" },

  { id: "upb-fils", country: "RO", city: "București", uni: "POLITEHNICA București", fac: "Facultatea de Inginerie în Limbi Străine",
    program: "Computer Science & IT (EN) / Informatique (FR)", domains: ["it", "eng"], lang: "en-ro", method: "examen",
    methodText: "Concurs conform Regulamentului UNSTPB 2026, plus un test de limbă. Facultatea are programe în engleză, franceză și germană; pentru germană există și un an pregătitor.",
    places: { b: 75, t: 15, note: "CTI în engleză, 2026; CTI în franceză: 46 / 5; Inginerie și management în germană: 25 / 5" }, verified: true,
    feeEUR: Math.round(5500 / EUR_LEI), feeText: "≈ 4.500–6.500 lei/an (estimare)",
    cut: { b: 9.0, t: 7.6 }, focus: ["mate", "info", "engleza", "limbi"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://fils.upb.ro" },

  { id: "upb-aima", country: "RO", city: "București", uni: "POLITEHNICA București", fac: "Facultatea de Antreprenoriat, Ingineria și Managementul Afacerilor",
    program: "Inginerie și management", domains: ["econ", "eng"], lang: "ro", method: "dosar",
    methodText: "Concurs conform Regulamentului UNSTPB 2026 (pe baza rezultatelor școlare sau mixt). Există variante în engleză și germană.",
    places: { b: 175, t: 75, note: "2026; în engleză: 70 / 30; în germană: 30 / 10" }, verified: true,
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 8.0, t: 6.0 }, focus: ["economie", "mate"], url: "https://faima.upb.ro" },

  { id: "upb-sport", country: "RO", city: "Pitești", uni: "POLITEHNICA București – Centrul Universitar Pitești", fac: "Facultatea de Științe, Educație Fizică și Informatică",
    program: "Educație fizică și sport / Kinetoterapie", domains: ["sport", "med"], lang: "ro", method: "vocational",
    methodText: "Probe practice sportive, plus elementele de dosar prevăzute de regulament. Locurile pentru sportivi nu se aplică la domeniul Educație fizică și sport.",
    places: { b: 95, t: 55, note: "Educație fizică și sport, 2026; Kinetoterapie: 45 / 15" }, verified: true,
    feeEUR: Math.round(4500 / EUR_LEI), feeText: "≈ 3.500–5.500 lei/an (estimare)",
    cut: { b: 7.8, t: 5.8 }, focus: ["sport", "bio"], url: "https://admitere.pub.ro" },

  { id: "upb-arte", country: "RO", city: "Pitești", uni: "POLITEHNICA București – Centrul Universitar Pitești", fac: "Facultatea de Teologie, Litere, Istorie și Arte",
    program: "Arte vizuale / Muzică", domains: ["arts"], lang: "ro", method: "vocational",
    methodText: "Probe de aptitudini (portofoliu sau probă practică de desen; la Muzică, probe muzicale) conform Regulamentului UNSTPB 2026.",
    places: { b: 19, t: 1, note: "Arte vizuale 2026; Muzică: 23 / 2" }, verified: true,
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "≈ 4.000–6.000 lei/an (estimare)",
    cut: { b: 8.0, t: 6.0 }, focus: ["arte", "muzica"], url: "https://admitere.pub.ro" },

  { id: "umfcd-med", country: "RO", city: "București", uni: "UMF „Carol Davila” București", fac: "Facultatea de Medicină",
    program: "Medicină (generală)", domains: ["med"], lang: "ro", method: "examen",
    methodText: "Concurs scris tip grilă din tematica publicată de UMF (Biologie, plus Chimie sau Fizică, după opțiune; universitatea publică manuale și caiete de întrebări). Nota de bac contează foarte puțin, așa că totul depinde de pregătirea pentru grilă. În 2026 au fost peste 2.700 de candidați la Medicină.",
    places: { b: 725, t: 260, note: "2026–2027" }, verified: true,
    feeEUR: Math.round(19000 / EUR_LEI), feeText: "19.000 lei/an (2026–2027), plătibili în 3 tranșe",
    cut: { b: 9.2, t: 8.3 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://umfcd.ro" },

  { id: "umfcd-stoma", country: "RO", city: "București", uni: "UMF „Carol Davila” București", fac: "Facultatea de Medicină Dentară / Farmacie",
    program: "Medicină dentară / Farmacie", domains: ["med"], lang: "ro", method: "examen",
    methodText: "Concurs scris tip grilă (Biologie/Chimie/Fizică, după facultate). În 2026: 800 de candidați la Stomatologie și 107 la Farmacie.",
    places: { b: 190, t: 80, note: "Stomatologie, ofertă 2025; Farmacie: 90 / 20" }, verified: false,
    feeEUR: Math.round(19000 / EUR_LEI), feeText: "Stomatologie 19.000 lei/an; Farmacie ~10.000 lei/an",
    cut: { b: 8.9, t: 7.8 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://umfcd.ro" },

  { id: "umfiasi-med", country: "RO", city: "Iași", uni: "UMF „Grigore T. Popa” Iași", fac: "Facultatea de Medicină",
    program: "Medicină (generală)", domains: ["med"], lang: "ro", method: "examen",
    methodText: "Concurs scris tip grilă. În 2026, ultima medie de admitere la buget în rezultatele provizorii a fost 7,90.",
    places: null, verified: false,
    feeEUR: Math.round(17000 / EUR_LEI), feeText: "≈ 15.000–19.000 lei/an (estimare; verifică pe umfiasi.ro)",
    cut: { b: 8.8, t: 7.8 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://www.umfiasi.ro" },

  { id: "ase-csie", country: "RO", city: "București", uni: "Academia de Studii Economice (ASE)", fac: "Facultatea de Cibernetică, Statistică și Informatică Economică",
    program: "Informatică economică / Cibernetică", domains: ["it", "econ"], lang: "ro", method: "examen",
    methodText: "Test grilă la Matematică (CSIE). În 2026, ASE a avut ~8.000 de locuri la licență, dintre care ~3.200 la buget. Înscrierea se face online.",
    places: { b: null, t: null, note: "Total ASE licență 2026: ~3.211 buget din ~8.031 locuri" }, verified: false,
    feeEUR: Math.round(7500 / EUR_LEI), feeText: "≈ 5.500–10.000 lei/an, în funcție de facultate",
    cut: { b: 9.3, t: 7.6 }, focus: ["mate", "info", "economie"], url: "https://ase.ro/admitere" },

  { id: "ase-rei", country: "RO", city: "București", uni: "Academia de Studii Economice (ASE)", fac: "Facultatea de Relații Economice Internaționale / Administrarea Afacerilor (EN)",
    program: "Economie și afaceri internaționale / Business (EN)", domains: ["econ"], lang: "ro", method: "dosar",
    methodText: "La majoritatea facultăților ASE media de admitere este 70% media de bac + 30% media anilor de liceu. Programele în limbi străine cer și un eseu motivațional și un test de competență lingvistică. Taxa de înscriere a fost de 150 lei (2025).",
    places: { b: null, t: null, note: "Total ASE licență 2026: ~3.211 buget din ~8.031 locuri" }, verified: false,
    feeEUR: Math.round(8000 / EUR_LEI), feeText: "≈ 5.500–10.000 lei/an, în funcție de facultate",
    cut: { b: 9.5, t: 8.0 }, focus: ["economie", "engleza", "mate"], url: "https://ase.ro/admitere" },

  { id: "ubb-info", country: "RO", city: "Cluj-Napoca", uni: "Universitatea Babeș-Bolyai (UBB)", fac: "Facultatea de Matematică și Informatică",
    program: "Informatică (RO / EN / HU / DE)", domains: ["it"], lang: "ro", method: "examen",
    methodText: "Probă scrisă (matematică/informatică), cu subiecte și bareme publicate. Rezultatele la concursul Mate-Info UBB, organizat în primăvară, pot înlocui sau îmbunătăți proba scrisă. Verifică broșura UBB 2026.",
    places: { b: null, t: null, note: "Total UBB 2026: 5.638 buget / 9.450 taxă la licență cu frecvență" }, verified: false,
    feeEUR: Math.round(6000 / EUR_LEI), feeText: "≈ 5.000–7.000 lei/an (estimare)",
    cut: { b: 9.0, t: 7.5 }, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://www.cs.ubbcluj.ro" },

  { id: "uaic-info", country: "RO", city: "Iași", uni: "Universitatea „Alexandru Ioan Cuza” (UAIC)", fac: "Facultatea de Informatică",
    program: "Informatică", domains: ["it"], lang: "ro", method: "dosar",
    methodText: "Admiterea se face pe baza rezultatelor școlare; verifică pe admitere.uaic.ro ponderile exacte pentru 2026. UAIC a avut 4.342 de locuri la buget la licență în 2026.",
    places: { b: null, t: null, note: "Total UAIC 2026: 4.342 buget din 8.322 locuri la licență" }, verified: false,
    feeEUR: Math.round(5000 / EUR_LEI), feeText: "5.000 lei/an pentru promoția admisă în 2026 (față de 3.600 anterior)",
    cut: { b: 8.8, t: 6.8 }, focus: ["mate", "info"], url: "https://admitere.uaic.ro" },

  { id: "uauim-arh", country: "RO", city: "București", uni: "Universitatea de Arhitectură și Urbanism „Ion Mincu”", fac: "Facultatea de Arhitectură",
    program: "Arhitectură", domains: ["arch"], lang: "ro", method: "vocational",
    methodText: "Probă practică de reprezentare grafică (desen). În iulie 2026 notele au fost între 2,65 și 9,10, deci pregătirea la desen (de obicei 1–2 ani) face diferența. Sesiunea I: 8–31 iulie; sesiunea a II-a: 1–15 septembrie 2026.",
    places: null, verified: false,
    feeEUR: Math.round(7000 / EUR_LEI), feeText: "≈ 6.000–8.000 lei/an (estimare; verifică decizia de taxe UAUIM)",
    cut: { b: 8.8, t: 7.3 }, focus: ["arte", "mate"], url: "https://admitere.uauim.ro" },

  // ───────────────────────── OLANDA ─────────────────────────
  { id: "nl-delft-cse", country: "NL", city: "Delft", uni: "Delft University of Technology (TU Delft)", fac: "",
    program: "BSc Computer Science and Engineering", domains: ["it"], lang: "en", method: "mixt",
    methodText: "Program numerus fixus, cu selecție proprie (teste online și criterii academice). Se cere matematică la nivel avansat (profil Mate-Info sau Științe ale Naturii) și engleză (IELTS 6.5 / Cambridge C1).",
    feeEUR: 2694, feeText: "2.694 €/an (taxa legală UE, 2026–2027)", deadline: "15 ianuarie (numerus fixus)",
    cut: { a: 9.3 }, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat"], url: "https://www.tudelft.nl/en/education/admission-and-application" },

  { id: "nl-delft-ae", country: "NL", city: "Delft", uni: "Delft University of Technology (TU Delft)", fac: "",
    program: "BSc Aerospace Engineering", domains: ["eng"], lang: "en", method: "mixt",
    methodText: "Numerus fixus, cu selecție proprie. Se cer matematică și fizică la nivel avansat și engleză C1.",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "15 ianuarie (numerus fixus)",
    cut: { a: 9.3 }, focus: ["mate", "fizica"], reqProfile: ["mateinfo", "stnat"], url: "https://www.tudelft.nl/en/education/admission-and-application" },

  { id: "nl-tue-me", country: "NL", city: "Eindhoven", uni: "Eindhoven University of Technology (TU/e)", fac: "",
    program: "BSc Mechanical Engineering", domains: ["eng"], lang: "en", method: "dosar",
    methodText: "Admitere pe dosar: diploma de bac, nivelul la matematică și fizică, engleză IELTS 6.5. TU/e predă licențele în engleză.",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "1 mai (verifică dacă programul are numerus fixus)",
    cut: { a: 8.2 }, focus: ["mate", "fizica"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://www.tue.nl/en/education/become-a-tue-student" },

  { id: "nl-uva-ebe", country: "NL", city: "Amsterdam", uni: "University of Amsterdam (UvA)", fac: "",
    program: "BSc Economics and Business Economics", domains: ["econ"], lang: "en", method: "dosar",
    methodText: "Dosar: bac + nivel de matematică suficient (de regulă profil real sau evaluarea matematicii) + engleză IELTS 6.5 / Cambridge C1.",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "1 mai (15 ianuarie dacă programul devine numerus fixus)",
    cut: { a: 8.4 }, focus: ["economie", "mate"], url: "https://www.uva.nl/en/education/bachelor-s" },

  { id: "nl-rug-psy", country: "NL", city: "Groningen", uni: "University of Groningen (RUG)", fac: "",
    program: "BSc Psychology (International)", domains: ["psy"], lang: "en", method: "dosar",
    methodText: "Bacalaureatul românesc este echivalat cu VWO și Psihologia nu are cerințe de materii (conform paginii RUG pentru România). Se cere engleză IELTS 6.5 / Cambridge C1.",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "1 mai (verifică numerus fixus)",
    cut: { a: 7.8 }, focus: ["psiho", "bio"], url: "https://www.rug.nl/bachelors/" },

  { id: "nl-um-law", country: "NL", city: "Maastricht", uni: "Maastricht University", fac: "",
    program: "European Law School (EN)", domains: ["law", "pol"], lang: "en", method: "dosar",
    methodText: "Dosar: diplomă, scrisoare de motivație și engleză C1. Învățarea se face pe grupe mici (Problem-Based Learning).",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "1 mai (verifică termenul exact)",
    cut: { a: 8.0 }, focus: ["istorie", "engleza", "psiho"], url: "https://www.maastrichtuniversity.nl/education/bachelor" },

  { id: "nl-leiden-iro", country: "NL", city: "Haga", uni: "Leiden University", fac: "",
    program: "BA International Relations and Organisations", domains: ["pol"], lang: "en", method: "mixt",
    methodText: "Program foarte căutat, cu procedură de selecție: dosar academic, motivație și, după caz, teste. Se cere engleză C1.",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "15 ianuarie (dacă are selecție) – verifică",
    cut: { a: 8.9 }, focus: ["istorie", "geografie", "engleza"], url: "https://www.universiteitleiden.nl/en/education/bachelors" },

  { id: "nl-wur-bt", country: "NL", city: "Wageningen", uni: "Wageningen University & Research", fac: "",
    program: "BSc Biotechnology", domains: ["bio", "sci"], lang: "en", method: "dosar",
    methodText: "Dosar: bac cu matematică, biologie și chimie la nivel bun (profil Științe ale Naturii sau Mate-Info) și engleză IELTS 6.0–6.5.",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "1 mai",
    cut: { a: 7.8 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://www.wur.nl/en/education-programmes/bachelor.htm" },

  // ───────────────────────── GERMANIA ─────────────────────────
  { id: "de-tum-inf", country: "DE", city: "München", uni: "Technische Universität München (TUM)", fac: "",
    program: "BSc Informatik", domains: ["it"], lang: "de", method: "mixt",
    methodText: "Eignungsfeststellungsverfahren: notele convertite, cu accent pe matematică, plus scrisoare de motivație și uneori interviu. Programul se predă în germană (C1). Taxele TUM se aplică doar studenților din afara UE.",
    feeEUR: 300, feeText: "0 € taxă de școlarizare; contribuție semestrială ~150 €", deadline: "15 iulie (semestrul de iarnă)",
    cut: { a: 8.9 }, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://www.tum.de/en/studies/application" },

  { id: "de-rwth-mb", country: "DE", city: "Aachen", uni: "RWTH Aachen University", fac: "",
    program: "BSc Maschinenbau (Inginerie mecanică)", domains: ["eng"], lang: "de", method: "dosar",
    methodText: "De regulă fără numerus clausus: candidații eligibili sunt admiși, iar selecția are loc de fapt în primii ani, care sunt foarte grei. Se cere germană C1 și un self-assessment online obligatoriu.",
    feeEUR: 650, feeText: "0 € taxă de școlarizare; contribuție semestrială ~320 € (cu abonament de transport)", deadline: "15 iulie",
    cut: { a: 7.3 }, focus: ["mate", "fizica"], url: "https://www.rwth-aachen.de/go/id/sxe/?lidx=1" },

  { id: "de-hd-med", country: "DE", city: "Heidelberg", uni: "Universität Heidelberg", fac: "",
    program: "Medizin (Medicină)", domains: ["med"], lang: "de", method: "mixt",
    methodText: "Înscriere prin hochschulstart. Ierarhizarea se face după nota convertită și testul TMS (Test für Medizinische Studiengänge), plus alte criterii. Concurența este extrem de mare și se cere germană C1.",
    feeEUR: 350, feeText: "0 € taxă pentru cetățenii UE (Baden-Württemberg taxează doar non-UE); contribuție semestrială ~170 €", deadline: "15 iulie (prin hochschulstart)",
    cut: { a: 9.7 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://hochschulstart.de" },

  { id: "de-lmu-psy", country: "DE", city: "München", uni: "Ludwig-Maximilians-Universität (LMU)", fac: "",
    program: "BSc Psychologie", domains: ["psy"], lang: "de", method: "dosar",
    methodText: "Numerus clausus foarte strict: ierarhizare după nota convertită (în ultimii ani, aproape de nota maximă). Se cere germană C1.",
    feeEUR: 300, feeText: "0 € taxă; contribuție semestrială ~150 €", deadline: "15 iulie",
    cut: { a: 9.6 }, focus: ["psiho", "bio", "mate"], url: "https://www.lmu.de/en/study/" },

  { id: "de-hsrw-me", country: "DE", city: "Kleve", uni: "Hochschule Rhein-Waal (universitate publică de științe aplicate)", fac: "",
    program: "BSc Mechanical Engineering (EN)", domains: ["eng"], lang: "en", method: "dosar",
    methodText: "Dosar: bac + engleză (IELTS ~6.0 sau echivalent). Universitatea are multe programe de licență predate integral în engleză.",
    feeEUR: 600, feeText: "0 € taxă; contribuție semestrială ~300 €", deadline: "15 iulie (verifică)",
    cut: { a: 7.0 }, focus: ["mate", "fizica"], url: "https://www.hochschule-rhein-waal.de/en" },

  { id: "de-hsrw-ir", country: "DE", city: "Kleve", uni: "Hochschule Rhein-Waal", fac: "",
    program: "BA International Relations (EN)", domains: ["pol"], lang: "en", method: "dosar",
    methodText: "Dosar: bac + engleză. Unul dintre puținele programe de licență în relații internaționale gratuite și predate în engleză în Germania.",
    feeEUR: 600, feeText: "0 € taxă; contribuție semestrială ~300 €", deadline: "15 iulie (verifică)",
    cut: { a: 7.5 }, focus: ["istorie", "engleza", "geografie"], url: "https://www.hochschule-rhein-waal.de/en" },

  { id: "de-fr-las", country: "DE", city: "Freiburg", uni: "Universität Freiburg – University College Freiburg", fac: "",
    program: "BA Liberal Arts and Sciences (EN)", domains: ["hum", "pol", "sci"], lang: "en", method: "mixt",
    methodText: "Selecție: dosar academic, eseuri și interviu. Program interdisciplinar în engleză, pe grupe mici.",
    feeEUR: 350, feeText: "0 € taxă pentru cetățenii UE; contribuție semestrială ~170 €", deadline: "Verifică (de regulă primăvara)",
    cut: { a: 8.6 }, focus: ["istorie", "psiho", "engleza"], url: "https://www.ucf.uni-freiburg.de" },

  // ───────────────────────── SPANIA ─────────────────────────
  { id: "es-ucm-psy", country: "ES", city: "Madrid", uni: "Universidad Complutense de Madrid", fac: "",
    program: "Grado en Psicología", domains: ["psy"], lang: "es", method: "dosar",
    methodText: "Acreditare UNEDasiss + PCE opționale; ierarhizare după nota de admitere (din 14). Se predă în spaniolă (B2 recomandat).",
    feeEUR: 1300, feeText: "≈ 1.000–1.600 €/an (preț pe credit, Comunidad de Madrid)", deadline: "PCE în mai/iunie; preînscriere în iunie–iulie",
    cut: { a: 8.6 }, focus: ["psiho", "bio"], url: "https://www.ucm.es/estudiar" },

  { id: "es-ub-med", country: "ES", city: "Barcelona", uni: "Universitat de Barcelona", fac: "",
    program: "Grau en Medicina", domains: ["med"], lang: "es", method: "dosar",
    methodText: "Ierarhizare după nota de admitere (din 14). Pragurile din ultimii ani au fost de peste 12,5–13, deci sunt necesare PCE la Biologie și Chimie. Se predă în spaniolă și catalană.",
    feeEUR: 2400, feeText: "≈ 2.000–2.800 €/an (Medicina are prețul pe credit cel mai mare)", deadline: "PCE în mai/iunie; preînscriere în iunie–iulie",
    cut: { a: 9.6 }, focus: ["bio", "chimie"], reqProfile: ["stnat", "mateinfo"], url: "https://www.ub.edu/web/portal/en/" },

  { id: "es-upm-inf", country: "ES", city: "Madrid", uni: "Universidad Politécnica de Madrid", fac: "",
    program: "Grado en Ingeniería Informática", domains: ["it", "eng"], lang: "es", method: "dosar",
    methodText: "UNEDasiss + PCE (Matematică II și Fizică cresc nota). Se predă în spaniolă.",
    feeEUR: 1300, feeText: "≈ 1.000–1.600 €/an", deadline: "PCE în mai/iunie; preînscriere în iunie–iulie",
    cut: { a: 8.3 }, focus: ["mate", "info", "fizica"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://www.upm.es" },

  { id: "es-upf-ibe", country: "ES", city: "Barcelona", uni: "Universitat Pompeu Fabra", fac: "",
    program: "International Business Economics (EN)", domains: ["econ"], lang: "en", method: "dosar",
    methodText: "UNEDasiss + PCE (Matematică aplicată sau Economie). Pragurile de admitere sunt ridicate. Programul se predă în engleză.",
    feeEUR: 1600, feeText: "≈ 1.200–2.000 €/an", deadline: "PCE în mai/iunie; preînscriere în iunie–iulie",
    cut: { a: 9.2 }, focus: ["economie", "mate", "engleza"], url: "https://www.upf.edu/web/graus" },

  { id: "es-uc3m-eco", country: "ES", city: "Madrid", uni: "Universidad Carlos III de Madrid", fac: "",
    program: "Grado en Economía (grupă în engleză)", domains: ["econ"], lang: "en", method: "dosar",
    methodText: "UNEDasiss + PCE. Grupa în engleză cere și un nivel atestat de engleză (B2–C1).",
    feeEUR: 1600, feeText: "≈ 1.200–2.200 €/an", deadline: "PCE în mai/iunie; preînscriere în iunie–iulie",
    cut: { a: 8.5 }, focus: ["economie", "mate"], url: "https://www.uc3m.es/bachelor-degree/home" },

  { id: "es-ugr-trad", country: "ES", city: "Granada", uni: "Universidad de Granada", fac: "",
    program: "Grado en Traducción e Interpretación", domains: ["lang"], lang: "es", method: "dosar",
    methodText: "UNEDasiss + PCE (limbă străină). Programul este foarte căutat, se predă în spaniolă și cere C1 în limba B.",
    feeEUR: 900, feeText: "≈ 750–1.100 €/an (Andaluzia are taxe mici și bonificații pentru examenele promovate)", deadline: "PCE în mai/iunie; preînscriere în iunie–iulie",
    cut: { a: 8.8 }, focus: ["engleza", "limbi", "romana"], url: "https://www.ugr.es" },

  // ───────────────────────── NORVEGIA ─────────────────────────
  { id: "no-ntnu-inf", country: "NO", city: "Trondheim", uni: "NTNU – Norwegian University of Science and Technology", fac: "",
    program: "Bachelor i informatikk", domains: ["it"], lang: "no", method: "dosar",
    methodText: "Prin Samordna opptak: ierarhizare după puncte calculate din note, cu cerințe de matematică. Se predă în norvegiană (B2/Bergenstest).",
    feeEUR: 150, feeText: "0 € taxă; taxă semestrială ~600–900 NOK", deadline: "1 martie (studii din străinătate) – verifică",
    cut: { a: 8.5 }, focus: ["mate", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://www.ntnu.edu/studies" },

  { id: "no-uio-psy", country: "NO", city: "Oslo", uni: "Universitetet i Oslo (UiO)", fac: "",
    program: "Bachelor i psykologi", domains: ["psy"], lang: "no", method: "dosar",
    methodText: "Samordna opptak, cu ierarhizare după puncte și concurență mare. Se predă în norvegiană.",
    feeEUR: 150, feeText: "0 € taxă; taxă semestrială ~600–900 NOK", deadline: "1 martie (studii din străinătate) – verifică",
    cut: { a: 9.2 }, focus: ["psiho", "bio"], url: "https://www.uio.no/english/studies/" },

  { id: "no-uio-pol", country: "NO", city: "Oslo", uni: "Universitetet i Oslo (UiO)", fac: "",
    program: "Bachelor i statsvitenskap (Științe politice)", domains: ["pol"], lang: "no", method: "dosar",
    methodText: "Samordna opptak, cu ierarhizare după puncte. Se predă în norvegiană.",
    feeEUR: 150, feeText: "0 € taxă; taxă semestrială ~600–900 NOK", deadline: "1 martie – verifică",
    cut: { a: 8.5 }, focus: ["istorie", "geografie"], url: "https://www.uio.no/english/studies/" },

  // ───────────────────────── SUEDIA ─────────────────────────
  { id: "se-uu-game", country: "SE", city: "Visby (Gotland)", uni: "Uppsala University – Campus Gotland", fac: "",
    program: "Bachelor's Programme in Game Design (EN)", domains: ["arch", "it", "arts"], lang: "en", method: "dosar",
    methodText: "Aplicare pe universityadmissions.se, cu ierarhizare după notele convertite. Se cere English 6 (IELTS 6.5).",
    feeEUR: 0, feeText: "0 € pentru cetățenii UE", deadline: "16 oct. 2026 – 15 ian. 2027",
    cut: { a: 8.0 }, focus: ["arte", "info"], url: "https://www.uu.se/en/study/bachelors-studies" },

  { id: "se-lund-dev", country: "SE", city: "Lund", uni: "Lund University", fac: "",
    program: "Bachelor's Programme in Development Studies (EN)", domains: ["pol", "soc"], lang: "en", method: "dosar",
    methodText: "Aplicare pe universityadmissions.se, cu ierarhizare după notele convertite. Se cere English 6.",
    feeEUR: 0, feeText: "0 € pentru cetățenii UE", deadline: "16 oct. 2026 – 15 ian. 2027",
    cut: { a: 8.6 }, focus: ["geografie", "istorie", "economie"], url: "https://www.lunduniversity.lu.se/apply" },

  { id: "se-mau-ixd", country: "SE", city: "Malmö", uni: "Malmö University", fac: "",
    program: "BA Interaction Design (EN)", domains: ["arch", "it"], lang: "en", method: "dosar",
    methodText: "Aplicare pe universityadmissions.se, cu ierarhizare după note. Se cere English 6.",
    feeEUR: 0, feeText: "0 € pentru cetățenii UE", deadline: "16 oct. 2026 – 15 ian. 2027",
    cut: { a: 7.7 }, focus: ["arte", "info", "psiho"], url: "https://mau.se/en/" },

  { id: "se-kth-dt", country: "SE", city: "Stockholm", uni: "KTH Royal Institute of Technology", fac: "",
    program: "Civilingenjör Datateknik (SV)", domains: ["it", "eng"], lang: "sv", method: "dosar",
    methodText: "Program de inginerie de 5 ani (licență + master integrat), predat în suedeză (Svenska 3). Se cer matematică și fizică avansate.",
    feeEUR: 0, feeText: "0 € pentru cetățenii UE", deadline: "16 oct. 2026 – 15 ian. 2027",
    cut: { a: 8.8 }, focus: ["mate", "fizica", "info"], reqProfile: ["mateinfo", "stnat"], url: "https://www.kth.se/en/studies" },

  // ───────────────────────── SUA ─────────────────────────
  // test: required | optional | blind (SAT/ACT); maxChance: plafon, pentru că admiterea e holistică
  { id: "us-mit", country: "US", city: "Cambridge, Massachusetts", uni: "Massachusetts Institute of Technology (MIT)", fac: "Universitate privată",
    program: "Bachelor of Science (Inginerie, Informatică, Științe, Economie)", domains: ["eng", "it", "sci", "econ"], lang: "en", method: "mixt",
    methodText: "Aplicare prin portalul propriu MIT: note, SAT/ACT obligatoriu, eseuri scurte, 2 recomandări, activități și un interviu opțional cu un absolvent. Rata de admitere este de ~4–5%. Olimpiadele internaționale contează foarte mult.",
    feeEUR: 56000, feeText: "≈ 60.000 $/an taxa de școlarizare, dar MIT acoperă integral nevoia financiară demonstrată și pentru studenții internaționali", deadline: "1 noiembrie (Early Action) / începutul lui ianuarie (Regular)",
    cut: { a: 9.9 }, maxChance: 20, test: "required", needBlind: true, focus: ["mate", "fizica", "info"], url: "https://mitadmissions.org" },

  { id: "us-berkeley", country: "US", city: "Berkeley, California", uni: "University of California, Berkeley", fac: "Universitate publică",
    program: "College of Letters & Science / Engineering (CS, Economie, Psihologie, Științe politice)", domains: ["it", "eng", "econ", "psy", "pol"], lang: "en", method: "mixt",
    methodText: "UC Application: note, 4 eseuri scurte (Personal Insight Questions) și activități. Nu ia în calcul SAT/ACT (test-blind) și nu cere recomandări. Rata de admitere este de ~11%, mult mai mică pentru studenții internaționali la Computer Science.",
    feeEUR: 45000, feeText: "≈ 48.000–52.000 $/an taxa pentru non-rezidenți; ajutor financiar foarte limitat pentru internaționali", deadline: "30 noiembrie",
    cut: { a: 9.6 }, maxChance: 40, test: "blind", focus: ["mate", "info", "economie", "psiho"], url: "https://admissions.berkeley.edu" },

  { id: "us-umich", country: "US", city: "Ann Arbor, Michigan", uni: "University of Michigan", fac: "Universitate publică",
    program: "LSA / Ross / Engineering (Economie, Business, Psihologie, Științe politice, Informatică)", domains: ["econ", "psy", "pol", "it", "hum"], lang: "en", method: "mixt",
    methodText: "Common App: note, eseuri, recomandări și activități. SAT/ACT este opțional (test-optional), dar un scor bun ajută. Rata de admitere este de ~16–18%.",
    feeEUR: 55000, feeText: "≈ 60.000–65.000 $/an taxa pentru non-rezidenți", deadline: "1 noiembrie (Early Action) / 1 februarie (Regular)",
    cut: { a: 9.4 }, maxChance: 50, test: "optional", focus: ["economie", "psiho", "istorie", "mate"], url: "https://admissions.umich.edu" },

  { id: "us-gatech", country: "US", city: "Atlanta, Georgia", uni: "Georgia Institute of Technology", fac: "Universitate publică",
    program: "Bachelor of Science in Engineering / Computer Science", domains: ["eng", "it"], lang: "en", method: "mixt",
    methodText: "Common App: accent pe matematică și științe, SAT/ACT cerut, eseu și activități. Rata de admitere este de ~13–17%, mai mică la Computer Science.",
    feeEUR: 30000, feeText: "≈ 33.000–35.000 $/an taxa pentru non-rezidenți", deadline: "Octombrie–noiembrie (Early Action) / ianuarie (Regular)",
    cut: { a: 9.3 }, maxChance: 50, test: "required", focus: ["mate", "fizica", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://admission.gatech.edu" },

  { id: "us-purdue", country: "US", city: "West Lafayette, Indiana", uni: "Purdue University", fac: "Universitate publică",
    program: "College of Engineering / Computer Science / Science", domains: ["eng", "it", "sci"], lang: "en", method: "mixt",
    methodText: "Common App: note (cu accent pe matematică), SAT/ACT cerut, eseuri scurte. Rata de admitere generală este de ~50%, dar la Inginerie și Computer Science e mai selectivă. Are burse de merit și pentru internaționali.",
    feeEUR: 27000, feeText: "≈ 29.000–31.000 $/an taxa pentru non-rezidenți și internaționali (taxa a fost înghețată mulți ani)", deadline: "1 noiembrie (Early Action) / 15 ianuarie (Regular)",
    cut: { a: 8.6 }, maxChance: 80, test: "required", focus: ["mate", "fizica", "info"], reqProfile: ["mateinfo", "stnat", "tehnologic"], url: "https://admissions.purdue.edu" }
];

const SOURCES = [
  ["UB – Locuri pe programe, licență 2026 (CA 12.06.2026, Senat 17.06.2026)", "https://admitere.unibuc.ro/wp-content/uploads/2026/06/Locuri-pe-programe-LICENTA-admitere-2026.pdf"],
  ["UB – Anexa 2: forma de concurs, licență 2026", "https://admitere.unibuc.ro/wp-content/uploads/2026/07/Anexa-2_Licenta_Forma-de-concurs-ADMITERE-2026_iulie.pdf"],
  ["UNSTPB – Numărul de locuri 2026–2027", "https://admitere.pub.ro/docs/Locuri%20Admitere_2026_Total.pdf"],
  ["UNSTPB – Regulamentul de admitere 2026 (cap. I–II)", "https://admitere.pub.ro/docs/Capitolul_I_si_Capitolul_II_Regulament_2026.pdf"],
  ["UMF „Carol Davila” – Oferta de școlarizare 2026", "https://umfcd.ro/wp-content/uploads/2026/ADMITERE_2026/OFERTA_ANUALA_DE_SCOLARIZARE/Oferta%20anuala%20de%20scolarizare%20programe%20de%20licenta.pdf"],
  ["Edupedu – Taxa la Medicină și Stomatologie UMFCD", "https://www.edupedu.ro/taxa-la-medicina-si-stomatologie-studii-universitare-de-licenta-creste-cu-4-000-de-lei-in-2025-2026-la-universitatea-de-medicina-si-farmacie-carol-davila-din-bucuresti/"],
  ["Edupedu – Grile Drept UB 2026", "https://www.edupedu.ro/grile-admitere-drept-2026-subiecte-si-baremele-de-la-examenul-pentru-facultatea-de-drept-a-universitatii-din-bucuresti-au-fost-publicate/"],
  ["Tribuna Învățământului – Admiterea 2026 la ASE", "https://tribunainvatamantului.ro/admiterea-2026-la-academia-de-studii-economice-din-bucuresti/"],
  ["Agerpres – UBB admitere 2026", "https://agerpres.ro/comunicate/2026/08/03/comunicat-de-presa---universitatea-babes-bolyai-din-cluj-napoca--1581795"],
  ["Agerpres – UAIC oferă peste 13.600 de locuri (2026)", "https://agerpres.ro/educatie-stiinta/2026/06/19/iasi-uaic-ofera-peste-13-600-de-locuri-la-admiterea-in-anul-universitar-2026-2027--1568218"],
  ["G4Media – UAIC taxe 2026–2027", "https://www.g4media.ro/universitatea-alexandru-ioan-cuza-din-iasi-taxe-mai-mari-cu-pana-la-20-incepand-cu-noul-an-universitar-2026-2027.html"],
  ["UAUIM – Condiții de admitere", "https://admitere.uauim.ro/f/Conditii%20admitere%202025-2026.pdf"],
  ["Capital.ro – Burse sociale 925 lei/lună (2026)", "https://www.capital.ro/burse-in-romania-de-peste-900-de-lei-luna-cine-poate-primi-banii-aplicatiile-trebuie-trimise-pana-pe-6-martie.html"],
  ["Radboud University – taxa legală 2026–2027", "https://www.ru.nl/en/education/bachelors/molecular-life-sciences/tuition"],
  ["UvA – Tuition fees", "https://www.uva.nl/en/education/fees-and-funding/tuition-fees.html"],
  ["University of Groningen – cerințe pentru România", "https://www.rug.nl/education/application-enrolment-tuition-fees/admission/non-dutch-qualification/bachelor/bachelor-entry-requirements/bachelorlinkscountry/romania"],
  ["UNEDasiss – Date cheie", "https://unedasiss.uned.es/fechas_clave&idioma=en"],
  ["Universidad de Alicante – admitere pentru absolvenți din UE", "https://web.ua.es/en/oia/acceso-preinscripcion-y-matricula/ingreso/ingreso-grados-estudios-extranjeros-union-europea.html"],
  ["Study.eu – Bachelors in Norway", "https://www.study.eu/guide/bachelors-in-norway"],
  ["SLU / universityadmissions.se – termene toamna 2027", "https://www.slu.se/en/study/programmes-courses/"],
  ["anabin (KMK) – recunoașterea diplomelor în Germania", "https://anabin.kmk.org"],
  ["MIT Admissions – aplicare și ajutor financiar", "https://mitadmissions.org"],
  ["UC Berkeley Admissions", "https://admissions.berkeley.edu"],
  ["University of Michigan Admissions", "https://admissions.umich.edu"],
  ["Georgia Tech Admission", "https://admission.gatech.edu"],
  ["Purdue Admissions", "https://admissions.purdue.edu"],
  ["Common App", "https://www.commonapp.org"]
];


/* ═════════ Extindere (noiembrie 2026): carieră, recuperarea investiției, rute alternative, birocrație ═════════ */

/* Salarii nete lunare ESTIMATE în România (lei), la început de carieră și după ~5 ani.
   Sunt repere orientative, construite pornind de la date publice din 2026 (salariul mediu net pe economie
   5.684 lei în mai 2026; media netă în IT ~8.000 lei; inginerie ~6.000 lei; medic rezident ~4.200–4.900 lei
   net de bază, mai mult cu sporuri și gărzi; profesor debutant ~3.500–4.800 lei net).
   work: stiluri de lucru tipice — fix (program fix), flex (flexibil / de acasă), ture (ture, gărzi), teren. */
const CAREER = {
  it:    { start: 5500, five: 11000, work: ["flex"] },
  eng:   { start: 4800, five: 8000,  work: ["fix", "teren"] },
  med:   { start: 5500, five: 12000, work: ["ture"], note: "Începutul înseamnă rezidențiat (3–6 ani după cei 6 ani de facultate)." },
  sci:   { start: 4200, five: 7000,  work: ["fix", "flex"] },
  bio:   { start: 3800, five: 6000,  work: ["fix", "teren"] },
  econ:  { start: 4300, five: 7500,  work: ["fix", "flex"] },
  law:   { start: 4000, five: 9000,  work: ["fix"], note: "Veniturile variază mult: avocatură, magistratură sau consultanță." },
  psy:   { start: 3600, five: 6000,  work: ["flex"] },
  pol:   { start: 3900, five: 6500,  work: ["fix", "teren"] },
  comm:  { start: 3700, five: 6000,  work: ["flex", "teren"] },
  lang:  { start: 3800, five: 5800,  work: ["flex"] },
  hum:   { start: 3600, five: 5200,  work: ["fix"] },
  soc:   { start: 3600, five: 5500,  work: ["fix", "teren"] },
  arch:  { start: 3900, five: 7000,  work: ["flex", "teren"] },
  arts:  { start: 3300, five: 5000,  work: ["flex"] },
  edu:   { start: 4200, five: 5500,  work: ["fix"], note: "Program scurt la catedră și vacanțe școlare." },
  sport: { start: 3600, five: 5500,  work: ["flex", "teren"] }
};

const WORK_STYLES = [
  { id: "fix", label: "Program fix", sub: "birou sau instituție, ore clare" },
  { id: "flex", label: "Flexibil sau de acasă", sub: "program liber, lucru remote" },
  { id: "ture", label: "Ture sau gărzi", sub: "nu mă deranjează nopțile și weekendurile" },
  { id: "teren", label: "Teren și deplasări", sub: "nu vreau să stau doar la birou" }
];

const LEVELS = {
  licenta: { label: "Licență", sub: "universitate, 3–6 ani" },
  postliceal: { label: "Școală postliceală", sub: "1,5–3 ani, calificare rapidă; se poate și fără bac" },
  dual: { label: "Program dual", sub: "facultate + practică plătită la o companie" },
  aplicat: { label: "Științe aplicate", sub: "universități practice (HBO, Olanda), cu stagiu inclus" }
};

/* Repere economice pe țară: cost de trai lunar (mijlocul intervalului), luni plătite pe an
   și raportul aproximativ dintre salariul net de început din țara respectivă și cel din România. */
Object.assign(COUNTRIES.RO, { livingEUR: 600,  months: 10, salaryFactor: 1 });
Object.assign(COUNTRIES.NL, { livingEUR: 1300, months: 12, salaryFactor: 2.9 });
Object.assign(COUNTRIES.DE, { livingEUR: 1100, months: 12, salaryFactor: 2.8 });
Object.assign(COUNTRIES.ES, { livingEUR: 1000, months: 12, salaryFactor: 1.8 });
Object.assign(COUNTRIES.NO, { livingEUR: 1500, months: 12, salaryFactor: 3.4 });
Object.assign(COUNTRIES.SE, { livingEUR: 1150, months: 12, salaryFactor: 2.6 });
Object.assign(COUNTRIES.US, { livingEUR: 1850, months: 12, salaryFactor: 4.5 });

/* Durata studiilor, în ani (implicit: 3; Spania și SUA: 4) */
const YEARS = {
  "ub-drept": 4, "ub-ti": 4, "upb-acs": 4, "upb-etti": 4, "upb-aero": 4, "upb-robot": 4, "upb-energ": 4,
  "upb-bio": 4, "upb-fils": 4, "upb-aima": 4, "umfcd-med": 6, "umfcd-stoma": 6, "umfiasi-med": 6, "uauim-arh": 6,
  "de-rwth-mb": 3.5, "de-hd-med": 6, "es-ub-med": 6, "se-kth-dt": 5
};
const yearsOf = p => p.years || YEARS[p.id] || (p.country === "ES" || p.country === "US" ? 4 : 3);

/* ───────── Rute alternative: școli postliceale, programe duale, universități de științe aplicate ───────── */
PROGRAMS.push(
  { id: "ro-pl-fundeni", level: "postliceal", country: "RO", city: "București", uni: "Școala Postliceală Sanitară „Fundeni”", fac: "Școală postliceală de stat",
    program: "Asistent medical generalist", domains: ["med"], lang: "ro", method: "examen", years: 3, noBac: true,
    methodText: "Școală postliceală sanitară de stat. Admiterea se face prin concurs (de regulă test din biologie – anatomia și fiziologia omului). Se pot înscrie absolvenții de liceu, cu sau fără diplomă de bacalaureat. Din 2026–2027 pregătirea are 4.600 de ore în 3 ani, aliniată cerințelor europene, deci calificarea este recunoscută în UE.",
    places: null, verified: false, feeEUR: 0, feeText: "locurile de la stat sunt fără taxă",
    cut: { b: 7.4, t: 6.0 }, focus: ["bio", "chimie"], salary: { start: 4200, five: 5500 }, work: ["ture"], url: "https://www.edu.ro" },

  { id: "ro-pl-alba", level: "postliceal", country: "RO", city: "Alba Iulia", uni: "Școala Postliceală Sanitară Alba Iulia", fac: "Școală postliceală de stat",
    program: "Asistent medical generalist", domains: ["med"], lang: "ro", method: "dosar", years: 3, noBac: true,
    methodText: "În 2026 au fost 56 de locuri finanțate de la buget, fără taxă de școlarizare, la învățământ de zi, cu durata de 3 ani. Înscrierile au avut loc între 1 iulie și 31 august 2026.",
    places: { b: 56, t: null, note: "Admitere 2026, conform presei locale" }, verified: false, feeEUR: 0, feeText: "fără taxă de școlarizare",
    cut: { b: 6.8, t: 5.5 }, focus: ["bio", "chimie"], salary: { start: 4200, five: 5500 }, work: ["ture"],
    url: "https://alba24.ro/admitere-2026-la-scoala-postliceala-sanitara-alba-iulia-56-de-locuri-fara-taxa-pentru-asistent-medical-generalist-1147471.html" },

  { id: "ro-pl-timisoara", level: "postliceal", country: "RO", city: "Timișoara", uni: "Colegiul Național „Ana Aslan” Timișoara", fac: "Școală postliceală de stat",
    program: "Asistent medical generalist", domains: ["med"], lang: "ro", method: "examen", years: 3, noBac: true,
    methodText: "Clase finanțate de la buget. În 2026 examenul de admitere a fost programat pe 26 august. Se pot înscrie absolvenții de liceu, cu sau fără diplomă de bacalaureat.",
    places: null, verified: false, feeEUR: 0, feeText: "clase finanțate de la buget",
    cut: { b: 7.0, t: 5.8 }, focus: ["bio", "chimie"], salary: { start: 4200, five: 5500 }, work: ["ture"], url: "https://cnanaaslan-tm.ro" },

  { id: "ro-pl-tarnaveni", level: "postliceal", country: "RO", city: "Târnăveni", uni: "UMFST „George Emil Palade” Târgu Mureș – Colegiul din Târnăveni", fac: "Învățământ postliceal în cadrul universității",
    program: "Asistent medical generalist", domains: ["med"], lang: "ro", method: "dosar", years: 3, noBac: true,
    methodText: "Învățământ postliceal organizat de universitate. În 2026 au fost 64 de locuri bugetate, cu durata studiilor de 3 ani.",
    places: { b: 64, t: null, note: "Admitere 2026" }, verified: false, feeEUR: 0, feeText: "locuri bugetate",
    cut: { b: 6.8, t: 5.5 }, focus: ["bio", "chimie"], salary: { start: 4200, five: 5500 }, work: ["ture"], url: "https://www.umfst.ro" },

  { id: "ro-pl-pitesti", level: "postliceal", country: "RO", city: "Pitești", uni: "POLITEHNICA București – Colegiul Terțiar Nonuniversitar (Pitești)", fac: "Învățământ postliceal în cadrul universității",
    program: "Analist programator", domains: ["it"], lang: "ro", method: "dosar", years: 1.5, noBac: true,
    methodText: "Calificare de nivel postliceal, cu durata de 1,5 ani. În 2025 au fost 28 de locuri la buget, fără taxă; verifică oferta curentă pe upit.ro.",
    places: { b: 28, t: null, note: "Ofertă 2025" }, verified: false, feeEUR: 0, feeText: "locuri la buget, fără taxă",
    cut: { b: 6.5, t: 5.5 }, focus: ["info", "mate"], salary: { start: 4000, five: 7000 }, url: "https://www.upit.ro" },

  { id: "ro-dual-uab", level: "dual", country: "RO", city: "Alba Iulia", uni: "Universitatea „1 Decembrie 1918” din Alba Iulia, în parteneriat cu Kaufland", fac: "Licență în regim dual",
    program: "Management în retail (dual)", domains: ["econ"], lang: "ro", method: "mixt", years: 3,
    methodText: "Licență duală: facultate, practică plătită la companie și job la final. Compania a anunțat 41 de locuri în trei programe duale, dintre care 30 la Management în retail. Selecția implică atât universitatea, cât și compania. În România există deja zeci de programe universitare duale.",
    places: { b: 30, t: null, note: "Locuri oferite de companie, 2026" }, verified: false, feeEUR: 0, feeText: "studii susținute de companie; practică plătită",
    cut: { b: 7.2, t: 6.0 }, focus: ["economie", "mate"], stipendEUR: 250, url: "https://www.uab.ro" },

  { id: "de-dhbw", level: "dual", country: "DE", city: "Stuttgart / Karlsruhe / Mannheim", uni: "Duale Hochschule Baden-Württemberg (DHBW)", fac: "Universitate publică duală",
    program: "Duales Studium: Wirtschaftsinformatik / BWL / Maschinenbau", domains: ["it", "econ", "eng"], lang: "de", langMin: "b2", method: "mixt", years: 3,
    methodText: "Te angajezi la o companie parteneră, care te plătește pe toată durata studiilor (de obicei ~800–1.700 € brut pe lună, în creștere în fiecare an), iar la 3 luni alternezi cursurile cu munca. Nu aplici la universitate, ci la companie, cu 12–18 luni înainte. Pentru candidații din străinătate există programul StartDual.international (DHBW Karlsruhe), care cere germană cel puțin B2 (de exemplu DSD II).",
    feeEUR: 0, feeText: "0 € taxă; primești salariu lunar de la companie", deadline: "Aplici la companii cu 12–18 luni înainte de 1 octombrie",
    cut: { a: 8.2 }, focus: ["mate", "info", "economie"], stipendEUR: 950, url: "https://www.dhbw.de" },

  { id: "nl-hanze-ib", level: "aplicat", country: "NL", city: "Groningen", uni: "Hanze University of Applied Sciences", fac: "Universitate publică de științe aplicate (HBO)",
    program: "BBA International Business", domains: ["econ"], lang: "en", method: "dosar", years: 4,
    methodText: "Program practic de 4 ani, în engleză, cu stagiu în companie și semestru în străinătate. La HBO admiterea e mai accesibilă decât la universitățile de cercetare: diploma de bac și engleză (de regulă IELTS 6.0).",
    feeEUR: 2694, feeText: "2.694 €/an (taxa legală UE, 2026–2027)", deadline: "1 mai (verifică)",
    cut: { a: 7.0 }, focus: ["economie", "engleza"], url: "https://www.hanze.nl/en" },

  { id: "nl-fontys-ict", level: "aplicat", country: "NL", city: "Eindhoven", uni: "Fontys University of Applied Sciences", fac: "Universitate publică de științe aplicate (HBO)",
    program: "BSc ICT (Software / AI / Cyber Security)", domains: ["it"], lang: "en", method: "dosar", years: 4,
    methodText: "Program practic de 4 ani, în engleză, cu proiecte pentru companii din regiunea Eindhoven și stagii. Admitere pe dosar: diplomă de bac și engleză (de regulă IELTS 6.0).",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "1 mai (verifică)",
    cut: { a: 7.0 }, focus: ["info", "mate"], url: "https://www.fontys.nl/en" },

  { id: "nl-thuas-es", level: "aplicat", country: "NL", city: "Haga", uni: "The Hague University of Applied Sciences", fac: "Universitate publică de științe aplicate (HBO)",
    program: "BA European Studies", domains: ["pol", "lang"], lang: "en", method: "dosar", years: 4,
    methodText: "Program practic în engleză, în orașul instituțiilor internaționale: politici europene, limbi străine, stagiu și schimb de experiență. Admitere pe dosar: diplomă de bac și engleză.",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "1 mai (verifică)",
    cut: { a: 7.0 }, focus: ["istorie", "engleza", "limbi"], url: "https://www.thuas.com" },

  { id: "nl-saxion-physio", level: "aplicat", country: "NL", city: "Enschede", uni: "Saxion University of Applied Sciences", fac: "Universitate publică de științe aplicate (HBO)",
    program: "BSc Physiotherapy (EN)", domains: ["sport", "med"], lang: "en", method: "mixt", years: 4,
    methodText: "Kinetoterapie în engleză, cu multă practică clinică. Locurile sunt limitate, deci poate exista o procedură de selecție; verifică termenul pe site.",
    feeEUR: 2694, feeText: "2.694 €/an", deadline: "15 ianuarie dacă are selecție (verifică)",
    cut: { a: 7.6 }, focus: ["sport", "bio"], url: "https://www.saxion.edu" }
);

/* ───────── Birocrație pe scurt: pașii esențiali pe fiecare țară (Ariadna îi detaliază pas cu pas) ───────── */
COUNTRY_RESEARCH.RO.paperwork = [
  "Te înscrii online pe platforma universității și plătești taxa de înscriere (~125–200 lei).",
  "Dosar: diploma de bacalaureat (sau adeverința, în anul absolvirii), foaia matricolă, certificatul de naștere, cartea de identitate, adeverința medicală, fotografii.",
  "După rezultate îți confirmi locul în termenul afișat; pentru locul la buget se depune diploma de bac în original.",
  "Semnezi contractul de studii și, dacă e cazul, depui cererea de cazare în cămin."
];
COUNTRY_RESEARCH.NL.paperwork = [
  "Îți faci cont în Studielink și alegi programul, apoi încarci documentele în portalul universității.",
  "Diploma de bac și foaia matricolă, traduse în engleză de un traducător autorizat, plus certificatul de limbă.",
  "După admitere plătești taxa (se poate și în rate) și cauți cazare din timp: e pasul cel mai greu în Olanda.",
  "La sosire te înregistrezi la primărie ca să primești numărul BSN, apoi îți deschizi cont bancar.",
  "Asigurarea de sănătate olandeză devine obligatorie dacă lucrezi; altfel folosești cardul european (EHIC)."
];
COUNTRY_RESEARCH.DE.paperwork = [
  "Trimiți dosarul prin uni-assist, hochschulstart sau direct la universitate, după program.",
  "Copii legalizate și traduceri autorizate ale diplomei de bac și ale foii matricole, plus certificatul de limbă (C1).",
  "Pentru înmatriculare ai nevoie de dovada asigurării de sănătate (cardul european, confirmat de o casă de asigurări germană).",
  "La sosire îți înregistrezi adresa la primărie (Anmeldung), de regulă în 14 zile, și îți deschizi cont bancar.",
  "Plătești contribuția semestrială și primești legitimația, care include de obicei transportul public."
];
COUNTRY_RESEARCH.ES.paperwork = [
  "Ceri acreditarea UNEDasiss: diploma de bac și foaia matricolă, cu traducere oficială în spaniolă (traducción jurada).",
  "Te înscrii la probele PCE, dacă vrei o notă de admitere mai mare.",
  "Faci preînscrierea (preinscripción) în comunitatea autonomă sau la universitatea dorită.",
  "După admitere te înmatriculezi și plătești creditele (se poate în rate).",
  "La sosire: înregistrarea ca cetățean UE (primești NIE) și empadronamiento la primărie."
];
COUNTRY_RESEARCH.NO.paperwork = [
  "Aplici prin Samordna opptak și încarci diploma de bac și foaia matricolă, cu traducere autorizată.",
  "Încarci dovada nivelului de norvegiană și de engleză.",
  "După admitere confirmi locul și plătești taxa semestrială.",
  "Dacă stai peste 3 luni, te înregistrezi la poliție ca cetățean UE și primești un număr de identificare.",
  "Îți deschizi cont bancar și aplici la cămin prin organizația studențească locală."
];
COUNTRY_RESEARCH.SE.paperwork = [
  "Îți faci cont pe universityadmissions.se și alegi până la 4 programe.",
  "Încarci diploma de bac și foaia matricolă (cu traducere) și certificatul de limbă, până la termenul pentru documente.",
  "Răspunzi la ofertă în termen; altfel pierzi locul.",
  "Dacă studiile durează peste un an, ceri personnummer la Skatteverket.",
  "Până atunci folosești cardul european de sănătate (EHIC)."
];
COUNTRY_RESEARCH.US.paperwork = [
  "Aplici prin Common App (sau portalul universității): foaie matricolă tradusă, eseuri, recomandări, scoruri SAT și TOEFL.",
  "Pentru ajutor financiar completezi formularele cerute de universitate (de exemplu CSS Profile).",
  "După admitere primești formularul I-20 și plătești taxa SEVIS (I-901).",
  "Completezi formularul DS-160 și mergi la interviul pentru viza de student F-1 la Ambasada SUA.",
  "Pregătești dovada mijloacelor financiare și vaccinările cerute de universitate."
];

SOURCES.push(
  ["undelucram.ro – Salarii IT de 8.000 lei net în prima jumătate a lui 2026", "https://www.undelucram.ro/ro/cumlucram/salarii-it-de-8000-lei-in-h1-2026-dar-puterea-de-cumparare-scade-2413"],
  ["Capital.ro – Salariul mediu net în 2026 și domeniile cel mai bine plătite", "https://www.capital.ro/salariul-mediu-net-a-crescut-usor-in-2026-dar-ramane-cu-30-sub-asteptarile-candidatilor-in-ce-domenii-se-castiga-cel-mai-bine.html"],
  ["Edupedu – Salariul profesorului debutant", "https://www.edupedu.ro/salariul-profesorului-debutant-ar-fi-trebuit-sa-ajunga-la-peste-5-000-de-lei-net-in-2026-cu-aproape-1-300-de-lei-mai-mult-decat-in-prezent/"],
  ["Playtech – Tabel salarii medici, asistenți și rezidenți (2026)", "https://playtech.ro/2026/tabel-salarii-medici-asistenti-si-rezidenti-cum-se-calculeaza-noile-venituri-brute-sporurile-care-se-iau-in-calcul/"],
  ["IamExpat – Salariul de început al absolvenților din Germania (~45.000 € brut/an)", "https://www.iamexpat.de/expat-info/german-expat-news/graduates-germany-earn-average-starting-salary-45000-euros"],
  ["Alba24 – Admitere 2026 la Școala Postliceală Sanitară Alba Iulia", "https://alba24.ro/admitere-2026-la-scoala-postliceala-sanitara-alba-iulia-56-de-locuri-fara-taxa-pentru-asistent-medical-generalist-1147471.html"],
  ["Edupedu – Noua programă pentru asistent medical generalist (4.600 de ore în 3 ani)", "https://www.edupedu.ro/noua-programa-scolara-pentru-calificarea-de-asistent-medical-generalist-aplicabila-din-2026-2027-pregatirea-se-aliniaza-la-noile-cerinte-europene-4-600-de-ore-de-formare-in-3-ani-mai-multa-practic/"],
  ["Alba24 – Studiul dual universitar la Kaufland și Universitatea din Alba Iulia", "https://alba24.ro/facultate-practica-platita-si-job-la-final-cum-functioneaza-studiul-dual-universitar-la-kaufland-p-1135333.html"],
  ["DHBW – Duale Hochschule Baden-Württemberg", "https://www.dhbw.de"]
);
