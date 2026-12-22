// English lives in index.html. Italian lives here under the same keys.
const it = {
  "skip": "Vai al contenuto",
  "nav-thesis": "Tesi", "nav-research": "Ricerca", "nav-background": "Profilo", "nav-contact": "Contatti",
  "theme": "Tema",
  "hero-title": "Visione artificiale, statistica e IA affidabile.",
  "hero-lead": "Ho una laurea magistrale in Data Science alla Sapienza Università di Roma e una triennale in Statistica. I miei interessi spaziano tra machine learning, modelli statistici, IA spiegabile e processi decisionali intelligenti.",
  "cta-thesis": "Vedi i miei lavori",
  "about-h": "Chi sono",
  "about-list-h": "I miei interessi tecnici e di ricerca",
  "about-1": "Nella tesi magistrale ho studiato il compromesso tra prestazioni predittive ed efficienza computazionale, sviluppando una pipeline leggera di deep learning per anticipare le interazioni con gli oggetti in video egocentrici.",
  "about-2": "Mi interessa in particolare la ricerca interdisciplinare e il modo in cui i metodi statistici e computazionali possono affrontare problemi pratici in sanità, ingegneria, scienza, finanza e società.",
  "about-3": "I miei recenti progetti di ricerca indipendenti, assistiti dall’IA, esplorano inferenza bayesiana, decisioni che tengono conto dell’incertezza, collaborazione uomo–IA, calibrazione delle probabilità, simulazione stocastica, ottimizzazione delle risorse e valutazione affidabile dell’IA.",
  "about-4": "In questi progetti cerco di capire non solo quanto bene funzionano i modelli, ma anche perché si comportano così, dove sbagliano e come i loro risultati possono aiutare a decidere meglio.",
  "about-5": "Ho inoltre un anno di esperienza professionale in Allianz Trade, dove ho lavorato con Python, SQL, Power BI e automazione dei report in un ambiente internazionale.",
  "about-6": "Sono disponibile per opportunità di PhD, EngD, assistente di ricerca, research engineering e data science applicata, in particolare nei Paesi Bassi e in Italia.",
  "int-1": "Machine learning, deep learning e visione artificiale",
  "int-2": "Inferenza bayesiana e modelli statistici",
  "int-3": "IA spiegabile, responsabile e affidabile",
  "int-4": "Decisioni in condizioni di incertezza",
  "int-5": "Simulazione stocastica e ottimizzazione",
  "int-6": "Efficienza computazionale e calcolo scientifico",
  "int-7": "Ricerca riproducibile e valutazione sperimentale",
  "thesis-kicker": "Tesi magistrale, 2026",
  "thesis-lead": "Dato un momento di un video in prima persona, quale oggetto userà la persona, che cosa ne farà e quando avverrà il contatto? Ho costruito una pipeline PyTorch in tre fasi che risponde a tutte e tre le domande e ho studiato quanto si possa ridurne il costo.",
  "pipe-a-h": "Trovare i candidati",
  "pipe-a": "Un rilevatore YOLOv8 con fine-tuning propone sei oggetti per fotogramma.",
  "pipe-a-n": "Recall@6",
  "pipe-b-h": "Prevedere l'interazione",
  "pipe-b": "Un modulo di fusione transformer prevede oggetto, azione e tempo al contatto. In questa configurazione le feature di ResNet18 superano VideoMAE.",
  "pipe-b-n": "punti di mAP sui candidati, ResNet18 rispetto a VideoMAE",
  "pipe-c-h": "Renderla più veloce",
  "pipe-c": "Il token pruning in inferenza, senza riaddestramento, ha mantenuto circa il 99,9% della mAP di base sui candidati nell'esperimento di pruning.",
  "pipe-c-n": "di latenza, da 40,7 a 23,6 ms",
  "thesis-note": "La previsione completa dell'interazione resta difficile: il modello con pesi di classe raggiunge il 4,81% di mAP top-5 complessiva e il 15,28% sui nomi. Oggetti rari e mani nascoste sono i principali casi di errore.",
  "link-thesis": "Codice, risultati e figure della tesi",
  "research-h": "Ricerca per tema",
  "t1": "IA affidabile e valutazione",
  "rg-1": "Se un radiologo può ricontrollare solo alcune decisioni assistite dall'IA, quali dovrebbero essere? Un benchmark retrospettivo su dati pubblici di 227 radiologi e 324 radiografie del torace, valutato su 1.701 letture mai usate in sviluppo.",
  "rg-2": "Affidare ai medici i casi in cui l'IA era meno sicura ha dato risultati peggiori di nessuna revisione. Nessuna strategia ha superato chiaramente la sola IA.",
  "rg-alt": "Grafico a linee della perdita di Brier media rispetto alla quota di revisione. L'assegnazione in base all'incertezza dell'IA ha la perdita più alta; le strategie apprese restano vicine alla sola IA fino al 25%.",
  "rg-cap": "Errore di previsione per quota di casi rivisti (figura in inglese). Più basso è meglio.",
  "link-rg": "Codice e report di RelianceGuard",
  "se-1": "Le metriche di movimento usate per gli avatar che segnano possono nascondere errori? Un protocollo prefissato con 4.800 confronti appaiati su 150 sequenze di movimento sintetiche.",
  "se-2": "L'allineamento temporale ha nascosto il 91–99% dell'errore dovuto al ritardo, e i dati mancanti potevano far sembrare migliori i punteggi.",
  "link-se": "Codice di SignEval",
  "t2": "Modelli bayesiani e statistici",
  "bo-h": "Regressione ordinale bayesiana",
  "bo-1": "Modelli bayesiani (R, JAGS) e frequentisti per livelli ordinati di obesità su 2.111 record, in gran parte sintetici nel dataset originale. Verificati con diagnostica MCMC, controlli predittivi a posteriori, WAIC e PSIS-LOO.",
  "bo-2": "Il modello bayesiano partial proportional odds ha raggiunto il 94,9% di accuratezza e un Brier score di 0,0837.",
  "link-bo": "Codice della regressione ordinale",
  "t3": "Simulazione e supporto alle decisioni",
  "bc-1": "Quando conviene che due regioni di confine condividano la capacità ospedaliera? Simulazione a eventi discreti e ottimizzazione di una rete fittizia: 10 scenari, 4 strategie, 12.000 esecuzioni.",
  "bc-2": "La condivisione ha aiutato chiaramente in 5 scenari su 10. I vantaggi complessivi potevano nascondere perdite per la regione che accoglie i pazienti.",
  "link-bc": "Codice e report di BorderCare-Sim",
  "cm-1": "È meglio prenotare in anticipo i materiali edili di recupero o conservarli in hub regionali? Un modello ad agenti con 31.200 simulazioni sintetiche.",
  "cm-2": "Gli hub hanno aumentato le richieste soddisfatte di 4,86 punti, a circa 2,7 volte il costo logistico. La prenotazione anticipata le ha ridotte di 2,74 punti.",
  "link-cm": "Codice di CircularMatch",
  "t4": "Basi e strumenti di machine learning",
  "rn-h": "RNN a livello di carattere in JAX puro",
  "rn-1": "Un modello linguistico ricorrente per dialoghi senza Flax né Optax: Adam manuale, schedulazione del learning rate e valutazione con loss e perplexity.",
  "link-rn": "Notebook della RNN",
  "rm-1": "Un flusso riproducibile per il rischio di credito che confronta regressione logistica e XGBoost, con PostgreSQL, MLflow, FastAPI, SHAP, Docker e test automatici.",
  "link-rm": "Codice di RiskML",
  "ai-note": "RelianceGuard, SignEval, BorderCare-Sim, CircularMatch e RiskML sono progetti indipendenti del 2026 che ho diretto con un aiuto sostanziale di assistenti di programmazione IA. Non sono sottoposti a revisione paritaria. SignEval, BorderCare-Sim e CircularMatch usano solo dati sintetici.",
  "bg-h": "Profilo",
  "edu-h": "Formazione",
  "edu1-d": "2020 – 2026", "edu1-t": "Laurea magistrale in Data Science", "edu1-p": "Sapienza Università di Roma",
  "edu1-x": "Voti selezionati: Statistical Methods 30/30, Neural Networks 30/30",
  "edu2-d": "2010 – 2015", "edu2-t": "Laurea triennale in Statistica",
  "award-h": "Premio", "award-t": "Primo posto, Image Classification with Real World Data Distributions",
  "exp-h": "Esperienza",
  "exp1-d": "Mag 2023 – Apr 2024", "exp1-t": "Data Analyst Intern", "exp1-p": "Allianz Trade, Roma",
  "exp1-x": "Automazione di report ricorrenti con Power BI e VBA, analisi di dati aziendali con SQL e Python, dashboard per Medio Oriente, Europa e Africa, e formazione dei colleghi sugli strumenti di BI.",
  "exp2-d": "Apr 2015 – Apr 2018", "exp2-t": "Data Analyst", "exp2-p": "Rasoul stores, Teheran",
  "exp2-x": "Analisi di dati commerciali e dei clienti di quattro negozi di elettronica.",
  "sk1-t": "Visione e ML", "sk1": "PyTorch, OpenCV, JAX, scikit-learn, rilevamento di oggetti, transfer learning, ottimizzazione dell'inferenza",
  "sk2-t": "Statistica", "sk2": "Inferenza bayesiana, MCMC, regressione ordinale, calibrazione, incertezza bootstrap, confronto tra modelli",
  "sk3-t": "Programmazione e dati", "sk3": "Python, R, SQL, PostgreSQL, Git, Docker, pytest, Power BI, Excel, VBA",
  "sk4-t": "Lingue", "sk4": "Inglese (professionale), italiano (intermedio), polacco (elementare), persiano (madrelingua), olandese in corso di studio",
  "contact-h": "Contatti"
};

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* storage blocked */ } }
};

const texts = [...document.querySelectorAll("[data-i18n]")].map((el) => ({ el, key: el.dataset.i18n, en: el.textContent }));
const alts = [...document.querySelectorAll("[data-i18n-alt]")].map((el) => ({ el, key: el.dataset.i18nAlt, en: el.alt }));
const langButtons = document.querySelectorAll("[data-lang]");

function setLanguage(lang) {
  const pick = (item) => (lang === "it" && it[item.key]) || item.en;
  texts.forEach((item) => { item.el.textContent = pick(item); });
  alts.forEach((item) => { item.el.alt = pick(item); });
  document.documentElement.lang = lang;
  langButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
}

langButtons.forEach((b) => b.addEventListener("click", () => {
  setLanguage(b.dataset.lang);
  store.set("language", b.dataset.lang);
}));
if (store.get("language") === "it") setLanguage("it");

document.getElementById("theme").addEventListener("click", () => {
  const root = document.documentElement;
  const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  store.set("theme", next);
});
