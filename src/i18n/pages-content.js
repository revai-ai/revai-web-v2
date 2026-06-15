// REVAI — content for the secondary pages (service detail, pricing, projects,
// references, blog, contact, gdpr). Transcribed verbatim from website-text-content.md.
// Merged into the main `content` tree in content.js. `cs` = Czech, `en` = English.

export const pages = {
  cs: {
    // ---------------------------------------------------------------- Voice agents
    voice: {
      meta: { title: 'Hlasový asistent — REVAI' },
      hero: {
        eyebrow: 'AI hlasový asistent',
        heading: 'Hlasový asistent, který <span class="hl">zvládne každý hovor.</span>',
        body: 'Inteligentní hlasový asistent, který vede přirozenou konverzaci a zvládne stovky hovorů současně. Vyřizuje požadavky, propojuje systémy a šetří čas vašemu týmu i zákazníkům.',
        cta1: 'Vyzkoušet asistenta',
        cta2: 'Prohlédnout ceník',
      },
      handles: {
        eyebrow: 'Co asistent zvládne',
        heading: 'Klíčové funkce hlasového asistenta',
        cards: [
          { title: 'Přirozená konverzace', desc: 'Pokročilé zpracování jazyka zajišťuje plynulou, lidsky znějící komunikaci — žádné robotické menu.' },
          { title: 'Zákaznická podpora', desc: 'Odpoví na časté dotazy, vyřeší běžné požadavky a v případě potřeby plynule přepojí na živého operátora.' },
          { title: 'Více hovorů současně', desc: 'Odbaví desítky hovorů najednou — bez čekání ve frontě a bez přetížení vašeho týmu.' },
          { title: 'Integrace se systémy', desc: 'Propojí se s nástroji, které už používáte — rezervační systémy, CRM nebo kalendář.' },
          { title: 'Přepis a sumarizace', desc: 'Každý hovor je přepsán a shrnut — výstupy snadno dohledáte nebo použijete pro reporting.' },
          { title: 'Personalizace hlasu', desc: 'Vyberte mužský nebo ženský hlas a přizpůsobte tón komunikace značce vaší firmy.' },
        ],
      },
      why: {
        eyebrow: 'Proč na tom záleží',
        heading: 'Dostupnost, úspora a náskok v jednom',
        items: [
          { title: 'Dostupnost 24/7', desc: 'Vaši zákazníci se dovolají kdykoliv — i mimo pracovní dobu, o víkendech a svátcích.' },
          { title: 'Nižší náklady', desc: 'Nevytváříme jen systém — vytváříme vašeho nového AI zaměstnance. Méně rutiny, výrazná úspora času.' },
          { title: 'Vývoj a inovace', desc: 'Sledujeme trendy, ladíme modely a dodáváme funkce, které vám drží konkurenční náskok.' },
        ],
        stats: [
          { value: '24/7', label: 'Zákazníci se dovolají kdykoliv' },
          { value: '60 %', label: 'Úspora nákladů — méně rutiny' },
          { value: '10+', label: 'Hovorů současně' },
        ],
      },
      process: {
        eyebrow: 'Jak to probíhá',
        heading: 'Od konzultace ke spuštění',
        steps: [
          { num: '01', title: 'Konzultace', desc: 'Probereme vaše potřeby, styl agenta a funkce — definujeme přesný use-case.' },
          { num: '02', title: 'Vývoj', desc: 'Dle vašeho zadání vytvoříme hlasového asistenta a doladíme detaily.' },
          { num: '03', title: 'Testování', desc: 'Společně otestujeme agenta tak, abyste byli s výslednou podobou maximálně spokojeni.' },
          { num: '04', title: 'Ostré spuštění', desc: 'Nasadíme agenta, optimalizujeme, dodáváme pravidelné reporty a rozšiřujeme funkce.' },
        ],
      },
      try: {
        eyebrow: 'Vyzkoušejte naživo',
        heading: 'Promluvte si s naším asistentem',
        body: 'Zavolejte si s naším AI hlasovým asistentem — stačí stisknout tlačítko níže.',
        tip: 'Tip: Hovory probíhají přes webový prohlížeč. Ujistěte se, že máte povolený přístup k mikrofonu.',
        cta: 'Vyzkoušet asistenta',
      },
      cases: {
        eyebrow: 'Případy využití',
        heading: 'Přizpůsobí se jakémukoliv oboru',
        items: [
          { title: 'Restaurace', desc: 'Příjem objednávek po telefonu, kontrola dostupnosti a potvrzení doručení — zvládne i špičky.' },
          { title: 'Ordinace a kliniky', desc: 'Plánování návštěv, potvrzování termínů a odpovědi na časté dotazy pacientů, 24/7.' },
          { title: 'E-commerce a podpora', desc: 'Sledování zásilek, reklamace a dotazy o produktech — rychlé odpovědi zvyšují konverze.' },
          { title: 'Reality', desc: 'Kvalifikace poptávek, rezervace prohlídek a přepojení na makléře — rychlejší reakce na leady.' },
          { title: 'Fitness a wellness', desc: 'Rezervace lekcí, správa členství a dotazy o dostupnosti — volající nikdy nečeká.' },
          { title: 'Hotely a ubytování', desc: 'Rezervace pokojů, potvrzení pobytu a změny termínů — napojení na rezervační systém či CRM.' },
        ],
        boxHeading: 'Nenašli jste svůj obor?',
        boxBody: 'Naši AI hlasoví asistenti se přizpůsobí jakémukoliv typu podnikání — probereme to na konzultaci.',
        boxCta: 'Spojit se s námi',
      },
    },

    // ----------------------------------------------------------- Process automation
    automation: {
      meta: { title: 'Automatizace procesů — REVAI' },
      hero: {
        eyebrow: 'Automatizace procesů',
        heading: 'Interní workflow, které <span class="hl">běží samy za vás.</span>',
        body: 'AI workflow nad vašimi systémy — automaticky zpracuje e-maily a dokumenty, sníží rutinní administrativu a propojí nástroje, které už používáte.',
        cta1: 'Nezávazná konzultace',
        cta2: 'Prohlédnout ceník',
      },
      automate: {
        eyebrow: 'Co automatizujeme',
        heading: 'Kde automatizace přináší největší úsporu',
        cards: [
          { title: 'Zpracování dokumentace', desc: 'Dokumenty jsou automaticky čteny, tříděny a připraveny k použití napříč systémy.' },
          { title: 'E-mailová a interní komunikace', desc: 'AI třídí zprávy podle priority, připravuje odpovědi a zakládá úkoly podle interních pravidel.' },
          { title: 'Onboarding a změnová agenda', desc: 'Automatické předání informací, kontrola podkladů a spuštění navazujících workflow.' },
          { title: 'Kontrola a compliance', desc: 'Automatická validace dat a postupů podle nastavených pravidel a interních politik.' },
          { title: 'Podpora rozhodování', desc: 'Automatická příprava reportů a podkladů, aby tým rozhodoval na základě aktuálních dat.' },
          { title: 'Centralizace know-how', desc: 'Firemní znalosti jsou systematicky využívány napříč procesy — nic se neztratí.' },
        ],
      },
      workflows: {
        eyebrow: 'Typická workflow',
        heading: 'Automatizace pro každé oddělení',
        items: [
          { title: 'HR a personální agenda', desc: 'Automatizace nástupů, změn zaměstnanců a kontroly personálních podkladů.' },
          { title: 'Obchod a nabídky', desc: 'Příprava cenových nabídek a práce s produktovými daty a podklady.' },
          { title: 'IT a technická agenda', desc: 'Zpracování technické dokumentace a správa změnových požadavků.' },
          { title: 'Právní a compliance', desc: 'Vytěžování smluv, kontrola podmínek a příprava právních podkladů.' },
          { title: 'Management a reporting', desc: 'Příprava reportů, sledování KPI a přehled procesního výkonu.' },
          { title: 'Interní procesní podpora', desc: 'Zpracování požadavků a příprava odpovědí podle interních pravidel.' },
        ],
      },
      connect: {
        eyebrow: 'Jak se systémy propojí',
        heading: 'Vrstva nad vaší stávající infrastrukturou',
        items: [
          { title: 'Napojení na vaše systémy', desc: 'AI pracuje nad nástroji, které už používáte — přes API, integrace a stávající úložiště dat.' },
          { title: 'Jeden tok, jeden výstup', desc: 'Roztroušené kroky se spojí do jednoho automatizovaného workflow s ověřeným výstupem.' },
          { title: 'Respektuje vaše procesy', desc: 'Automatizace dodržuje oprávnění, interní politiky a logiku, kterou už máte zavedenou.' },
        ],
      },
      process: {
        eyebrow: 'Jak to probíhá',
        heading: 'Od analýzy k nasazení',
        steps: [
          { num: '01', title: 'Analýza procesů', desc: 'Zanalyzujeme interní workflow, najdeme automatizovatelné kroky a definujeme cílový stav.' },
          { num: '02', title: 'Návrh a konfigurace', desc: 'Navrhneme AI workflow, nastavíme pravidla, napojíme systémy a připravíme automatizace.' },
          { num: '03', title: 'Pilotní provoz', desc: 'Ověříme automatizaci na reálných datech a doladíme výjimky a pravidla.' },
          { num: '04', title: 'Nasazení a optimalizace', desc: 'Nasadíme do ostrého provozu, sledujeme výkon a postupně rozšiřujeme další procesy.' },
        ],
      },
      outcomes: {
        eyebrow: 'Výsledky',
        heading: 'Co tím získáte',
        items: [
          'Méně rutinní administrativy a více času na hodnotnou práci.',
          'Konec ručního hledání — ověřený výstup přijde sám.',
          'Procesy běží podle pravidel, oprávnění a compliance.',
          'Systém pracuje s aktuálními daty a stále se zlepšuje.',
        ],
      },
    },

    // ---------------------------------------------------------------- AI app dev
    aiapp: {
      meta: { title: 'Vývoj AI aplikací — REVAI' },
      hero: {
        eyebrow: 'Vývoj AI aplikací',
        heading: 'Custom AI aplikace <span class="hl">postavené na míru.</span>',
        body: 'Potřebujete unikátní AI aplikaci? Navrhneme a postavíme řešení na míru — od prototypu k produkci, propojené s vašimi systémy a daty.',
        cta1: 'Promluvme si o projektu',
        cta2: 'Prohlédnout ceník',
      },
      build: {
        eyebrow: 'Co stavíme',
        heading: 'AI aplikace, které řeší skutečné problémy',
        cards: [
          { title: 'Inteligentní nástroje', desc: 'AI aplikace, které myslí spolu s vámi — od zpracování dat po rozhodovací logiku v rutinních krocích.' },
          { title: 'Propojení systémů', desc: 'AI rozhoduje, co se má stát dál — schválí požadavek, vyhodnotí obsah nebo předá data dalšímu systému.' },
          { title: 'Aplikace nad daty', desc: 'Různé zdroje, API a firemní nástroje sjednotíme do jednoho prostředí, které data propojí a zobrazí.' },
          { title: 'Zjednodušení práce', desc: 'Od chytrých formulářů po asistenty, kteří pomáhají při rozhodování i každodenní komunikaci.' },
        ],
      },
      cases: {
        eyebrow: 'Případy využití',
        heading: 'Kde dává custom AI smysl',
        items: [
          { title: 'Interní AI nástroje', desc: 'Aplikace na míru pro váš tým — zpracování dat, vyhledávání a rozhodovací podpora na jednom místě.' },
          { title: 'AI asistenti a chatboti', desc: 'Konverzační rozhraní nad vašimi daty a procesy, dostupné zákazníkům i zaměstnancům.' },
          { title: 'Zpracování dokumentů', desc: 'Vytěžování, klasifikace a sumarizace dokumentů s ověřeným výstupem do vašich systémů.' },
          { title: 'Datové aplikace a dashboardy', desc: 'Přehledy a aplikace, které propojí roztříštěná data a převedou je do akčních rozhodnutí.' },
        ],
      },
      prototype: {
        eyebrow: 'Od prototypu k produkci',
        heading: 'Ověřte hodnotu dřív, než investujete',
        body: 'Začínáme rychlým prototypem, který ukáže směr a hodnotu. Funkce rozšiřujeme postupně podle reálné zpětné vazby — bez přepisování a se škálovatelnou architekturou.',
        checklist: [
          'Rychlý prototyp, který ověří hodnotu dřív, než investujete do plné verze.',
          'Postupné rozšiřování funkcí podle reálné zpětné vazby uživatelů.',
          'Čistý, udržovatelný kód a architektura připravená na růst.',
          'Plynulý přechod z prototypu do produkčního provozu bez přepisování.',
        ],
      },
      integrations: {
        eyebrow: 'Integrace a data',
        heading: 'Propojené, aktuální a bezpečné',
        items: [
          { title: 'Integrace s vašimi systémy', desc: 'Napojíme aplikaci na nástroje, které už používáte — přes API, webhooky a stávající úložiště.' },
          { title: 'Práce s vašimi daty', desc: 'AI integruje různé zdroje informací do jednoho prostředí a pracuje s aktuálními daty.' },
          { title: 'Bezpečné zacházení s daty', desc: 'Respektujeme oprávnění, soukromí a interní politiky — bezpečnost je součástí návrhu.' },
        ],
      },
      process: {
        eyebrow: 'Jak to probíhá',
        heading: 'Od nápadu ke spuštění',
        steps: [
          { num: '01', title: 'Plánování', desc: 'Definujeme cíl, uživatele a datové zdroje a vytvoříme první návrh funkcí a scénářů.' },
          { num: '02', title: 'Návrh a prototyp', desc: 'Navrhneme UX/UI a uživatelský tok, postavíme prototyp a integrujeme AI modely.' },
          { num: '03', title: 'Vývoj a testování', desc: 'Doladíme funkce s největší hodnotou a otestujeme přesnost modelu i reakce AI.' },
          { num: '04', title: 'Nasazení a péče', desc: 'Aplikaci nasadíme, sledujeme výkon a poskytujeme průběžnou podporu a optimalizaci.' },
        ],
        boxHeading: 'Máte nápad na AI aplikaci?',
        boxBody: 'Probereme cíl, data a první funkce na nezávazné konzultaci.',
        boxCta: 'Promluvme si',
      },
    },

    // ------------------------------------------------------------------- Pricing
    pricing: {
      meta: { title: 'Ceník — REVAI' },
      hero: { eyebrow: 'Ceník', heading: 'Ceník jednotlivých služeb' },
      nav: ['Hlasový asistent', 'Automatizace procesů', 'Tvorba moderních webů', 'AI App Development'],
      ctaLabel: 'Nezávazná konzultace',
      voice: {
        heading: 'Měsíční balíčky',
        intro: 'Hlasové asistenty nabízíme jako měsíční balíčky. Ceny jsou orientační — finální cenu potvrdíme po úvodní konzultaci a upřesnění rozsahu.',
        packages: [
          {
            name: 'Basic',
            price: 'od 3 900 Kč / měsíc',
            desc: 'Jednoduchý asistent pro FAQ a základní příjem hovorů.',
            features: ['Jednoduchý hlasový asistent', 'Odpovědi ze znalostní databáze', 'Jeden jazyk', 'Vhodné pro FAQ a jednoduchý příjem hovorů', 'Základní měsíční správa a podpora'],
          },
          {
            name: 'Business',
            badge: 'Doporučujeme',
            featured: true,
            price: 'od 7 900 Kč / měsíc',
            desc: 'Pokročilejší scénáře hovorů s napojením na vaše systémy.',
            features: ['Až 2 integrace (API, kalendář, rezervace, interní systém)', 'Dva jazyky', 'Pokročilejší scénáře hovorů', 'Vyšší úroveň SLA podpory', 'Měsíční správa a optimalizace'],
          },
          {
            name: 'Premium',
            price: 'od 15 900 Kč / měsíc',
            desc: 'Pro vyšší objem hovorů a víceprocesní nasazení.',
            features: ['Až 4 integrace', 'Napojení na CRM', 'Až 5 jazyků', 'Pokročilá workflow', 'Prioritní SLA a podpora'],
          },
        ],
        usageNote: 'Provozní náklady na samotné hovory nejsou součástí měsíčního balíčku. Cena za minutu provozu se obvykle pohybuje přibližně mezi 3–6 Kč/min v závislosti na využití, nastavení modelu a hlasu a nákladech poskytovatelů. Jde o orientační odhad, nikoliv garantovanou cenu.',
        disclaimer: 'Ceny jsou orientační a závisí na konkrétním řešení a rozsahu funkcí. Finální cenovou nabídku Vám připravíme po úvodní schůzce.',
      },
      automation: {
        heading: 'Automatizace procesů',
        intro: 'Jednorázová implementace a měsíční správa. Ceny jsou orientační — přesný rozsah i finální cenu potvrdíme po úvodní konzultaci.',
        benefits: ['Úspora času', 'Propojení systémů', 'Bezpečný přístup', 'Neustálé zlepšování'],
        packages: [
          { name: 'Starter', title: 'Startovní automatizace', features: ['1–2 automatizace', 'Základní integrace', 'Standard SLA'], price: 'od 23 900 Kč (jednorázově)', priceSub: 'Správa od 2 150 Kč / měsíc' },
          { name: 'Business', title: 'Business automatizace', badge: 'Doporučujeme', featured: true, features: ['Více automatizací a integrací', 'Premium SLA', 'Monitoring a reporting'], price: 'od 39 900 Kč (jednorázově)', priceSub: 'Správa od 3 590 Kč / měsíc' },
          { name: 'Na míru', title: 'Automatizační systém na míru', features: ['Komplexní procesy a více systémů', '24/7 SLA', 'On-prem možnost'], price: 'od 88 900 Kč (jednorázově)', priceSub: 'Správa od 7 900 Kč / měsíc' },
        ],
        disclaimer: 'Ceny jsou orientační a závisí na konkrétním řešení a rozsahu funkcí. Přesný rozsah i finální cenu potvrdíme po úvodní konzultaci.',
      },
      web: {
        heading: 'Projektové balíčky',
        intro: 'Vyberte úroveň podle cíle webu. Konečná cena vždy vychází z rozsahu projektu.',
        badge: 'Doporučujeme',
        prices: ['od 12 900 Kč', 'od 27 900 Kč', 'od 44 900 Kč'],
        disclaimer: 'Ceny jsou orientační. Měsíční údržbu lze zahrnout podle dohodnutého rozsahu. Finální cenu potvrdíme po konzultaci a upřesnění zadání.',
      },
      aiapp: {
        heading: 'AI App Development',
        intro: 'Od nápadu po plně funkční AI aplikaci – na míru Vašim datům, procesům i cílům',
        cta: 'Získat přesnou kalkulaci',
        types: [
          { name: 'MVP / Starter Project', subtitle: 'Ideální pro první verzi Vašeho nápadu', desc: 'Rychlý vývoj jednoduché AI aplikace nebo prototypu pro ověření konceptu. Zahrnuje základní logiku, API integraci a testovací prostředí.', priceNote: 'Cena dle rozsahu projektu – stanovujeme po krátké konzultaci.' },
          { name: 'Advanced AI Application', subtitle: 'Kompletní řešení propojené s Vašimi systémy', desc: 'Vývoj robustní aplikace s uživatelským rozhraním, RAG komponenty, datovými integracemi a administrací. Ideální pro firmy, které chtějí AI zapojit do každodenních procesů.', priceNote: 'Cena dle rozsahu projektu – individuální návrh po úvodním jednání.' },
          { name: 'Enterprise Solution', subtitle: 'Komplexní vývoj pro velké organizace', desc: 'Škálovatelná AI řešení s důrazem na bezpečnost, výkon a integrace do interní infrastruktury. Zahrnuje custom backend, SSO, více modulů, monitoring a reporting.', priceNote: 'Cena dle rozsahu projektu – připravujeme nabídku na míru po analýze potřeb.' },
        ],
        disclaimer: 'Každý AI projekt je unikátní. Po krátké konzultaci vám připravíme návrh řešení, harmonogram a cenový odhad – zcela nezávazně.',
      },
    },

    // ------------------------------------------------------------------ Projects
    projects: {
      meta: { title: 'Projekty — REVAI' },
      hero: { eyebrow: 'Naše práce', heading: 'Projekty', sub: 'Ukázky reálných řešení, která jsme doručili klientům napříč obory.' },
      linkText: 'Zobrazit projekt',
      loadMore: 'Načíst další projekty',
      items: [
        { tag: 'AI chatbot', title: 'Automatizace komunikace s pacienty pomocí AI chatbota', desc: 'AI chatbot, který automaticky odpovídá pacientům, pracuje s aktuálními informacemi a výrazně odlehčuje recepci.' },
        { tag: 'Voice AI', title: 'Automatizace telefonické komunikace pro golfový resort pomocí hlasového AI asistenta', desc: 'Hlasový AI asistent, který vyřizuje hovory, poskytuje informace a zpracovává rezervace napojené na systémy.' },
        { tag: 'Voice AI', title: 'Hlasový AI asistent pro komunikaci s pacienty v psychiatrické léčebně', desc: 'Voice AI asistent, který odbavuje hovory pacientů bez čekání a strukturuje jejich požadavky.' },
        { tag: 'Automatizace', title: 'Automatizace zpracování a úpravy dokumentů pomocí AI', desc: 'Automatizace, která hromadně upravuje dokumenty podle pravidel a šetří desítky hodin práce.' },
        { tag: 'AI systém', title: 'Tvorba a automatizace webových stránek pomocí AI během několika hodin', desc: 'Web vytvořený během hodin, napojený na systémy, připravený na prodej i marketing.' },
        { tag: 'Automatizace', title: 'Automatizovaný outbound systém pro získávání schůzek v e-commerce segmentu', desc: 'Systém, který vyhledává firmy, personalizuje oslovení a plní kalendář schůzkami.' },
        { tag: 'Automatizace', title: 'Automatizace emailové komunikace v Microsoft 365 pomocí AI', desc: 'AI systém, který třídí emaily, navrhuje odpovědi a zpracovává přílohy.' },
        { tag: 'AI systém', title: 'Interní AI asistent pro práci s firemními dokumenty a znalostmi', desc: 'AI asistent, který zpřístupňuje firemní informace podle role uživatele.' },
      ],
    },

    // ---------------------------------------------------------------- References
    references: {
      meta: { title: 'Reference — REVAI' },
      hero: { eyebrow: 'Reference', heading: 'Reference našich klientů' },
      stats: [
        { value: '20+', label: 'Spokojených klientů' },
        { value: '3 000+', label: 'Hodin ušetřeno měsíčně' },
        { value: '98 %', label: 'Míra spokojenosti' },
        { value: '100 %', label: 'Individuální přístup' },
      ],
      resultsHeading: 'Měřitelné výsledky',
      cases: [
        {
          company: 'AGE CENTRUM',
          industry: 'Ambulantní zdravotnické zařízení v Olomouci',
          contactName: 'Mgr. Jakub MALOTA, MBA',
          contactRole: 'Ředitel, Jednatel',
          testimonial: 'Na recepci jsme zvažovali, jestli přijmout novou posilu, nebo zkusit AI asistenta. Dnes nám AI Voice Agent od AMAI odbaví přes 850+ hovorů měsíčně — objednávky léků, dotazy pacientů i nové registrace. Sestřička má více času na péči o pacienty a provoz recepce je plynulejší.',
          results: [
            { value: '95 %', label: 'Počet zpracovaných požadavků', detail: '95 % hovorů vyřešeno bez nutnosti přepojení' },
            { value: '30h+', label: 'Úspora lidské práce', detail: 'Desítky hodin rutinní práce měsíčně převedeny na automatizaci' },
            { value: '3s', label: 'Průměrná doba odezvy', detail: 'Průměrná reakce do 3 sekund' },
            { value: '99,9 %', label: 'Dostupnost', detail: '99,9 % provozní dostupnost' },
          ],
        },
        {
          company: 'NÁSKOK',
          industry: 'Regenerační studio',
          contactName: 'Ing. Štěpán Wagner Ph.D.',
          contactRole: 'Jednatel',
          testimonial: 'Chatbot od AMAI nám pomáhá zrychlit komunikaci se zákazníky – odpovídá na časté dotazy ohledně konkrétních služeb a informací. Zákazníci dostanou odpověď během pár sekund.',
          results: [
            { value: '70 %', label: 'Dotazů vyřeší chatbot samostatně' },
            { value: '3s', label: 'Odpověď během 3s' },
            { value: '24/7', label: 'Dostupnost' },
          ],
        },
        {
          company: 'ŠIMA MASÁŽE',
          industry: 'Masáže Znojmo',
          contactName: 'Šimon Machala',
          contactRole: 'Masér',
          testimonial: 'Poptával jsem jednoduchou automatizaci, která mi pomůže zajistit přísun nových klientů. Řešení, které dříve trvalo přes půl roku, mi kluci z REVAI dodali během pár dní. Díky!',
          results: [
            { value: '100 %', label: 'Přístup' },
          ],
        },
        {
          company: 'ROYAL BEROUN GOLF CLUB',
          industry: 'Golfový klub v ČR',
          contactName: 'Vojtěch Matějček',
          contactRole: 'Prokurista',
          testimonial: 'Chtěli jsme, aby se náš tým mohl více věnovat hostům a méně rutinním hovorům. AI hlasový asistent od AMAI dnes zajišťuje rezervace hotelu i golfu a odpovídá na časté dotazy. Recepce funguje hladce a hosté se dovolají rychleji.',
          results: [
            { value: '93 %', label: 'Počet zpracovaných požadavků' },
            { value: '40h', label: 'Úspora lidské práce' },
            { value: '3s', label: 'Průměrná doba odezvy' },
            { value: '2', label: 'Jazyky' },
          ],
        },
      ],
    },

    // --------------------------------------------------------------------- Blog
    blog: {
      meta: { title: 'Blog — REVAI' },
      hero: { eyebrow: 'Blog', heading: 'Články o AI automatizaci', sub: 'Objevte nejnovější trendy a poznatky ze světa umělé inteligence' },
      loadMore: 'Načíst další články',
      readMore: 'Číst více',
      items: [
        { title: 'Google uvádí Gemini 2.5 s rozšířeným kontextem', category: 'AI Trendy', date: '18. ledna 2026', readTime: '5 min čtení', excerpt: 'Google oznámil aktualizaci modelu Gemini 2.5, která výrazně rozšiřuje kontextové možnosti a zlepšuje práci s multimodálními vstupy. Nová verze se zaměřuje především na stabilitu a přesnost při dlouhých dokumentech a analytických úlohách.' },
        { title: 'OpenAI představuje GPT-5 pro enterprise nasazení', category: 'AI Trendy', date: '6. února 2026', readTime: '6 min čtení', excerpt: 'Společnost OpenAI uvedla novou generaci modelu GPT-5 zaměřenou na firemní prostředí. Nová verze přináší výrazně lepší práci s dlouhým kontextem, vyšší přesnost odpovědí a stabilnější výkon při automatizaci komplexních workflow.' },
        { title: 'DeepSeek vydává V3.1-Terminus', category: 'AI Trendy', date: '12. srpna 2025', readTime: '5 min čtení', excerpt: 'Společnost DeepSeek představila aktualizovanou verzi svého modelu V3.1, označenou jako Terminus. Tento release se nezaměřuje na nové funkce, ale na zásadní zlepšení stability, spolehlivosti a konzistence výstupů.' },
        { title: 'ByteDance uvádí Kling 2.5: Video 2K model', category: 'AI Trendy', date: '23. září 2025', readTime: '6 min čtení', excerpt: 'Společnost ByteDance představila novou verzi svého open-source modelu pro generování videa — Kling 2.5. Model přináší úroveň kvality, konzistence a kontroly, která se přibližuje špičkovým proprietárním systémům.' },
        { title: 'Google sjednocuje své AI nástroje', category: 'AI Trendy', date: '12. října 2025', readTime: '7 min čtení', excerpt: 'Google zcela přepracoval své vývojové prostředí AI Studio a spojil všechny hlavní generativní modely do jednoho sjednoceného rozhraní.' },
        { title: 'Anthropic uvádí Claude Haiku 4.5', category: 'AI Trendy', date: '1. září 2025', readTime: '8 min čtení', excerpt: 'Společnost Anthropic představila nový model Claude Haiku 4.5, který posouvá hranice výkonu i efektivity. Cíl je jasný — odstranit nutnost volby mezi rychlostí, cenou a inteligencí.' },
        { title: 'Malý, ale geniální - nový TRM model', category: 'AI Trendy', date: '24. července 2025', readTime: '5 min čtení', excerpt: 'Nový model Tiny Recursive Model (TRM), který vytvořil výzkumník ze společnosti Samsung, ukazuje, že výkon umělé inteligence nemusí záviset jen na velikosti.' },
        { title: 'OpenAI posouvá Codex na novou úroveň', category: 'AI Trendy', date: '20. června 2025', readTime: '6 min čtení', excerpt: 'OpenAI představila významný upgrade modelu Codex, který se mění z pouhého nástroje pro doplňování kódu na autonomního vývojového agenta.' },
      ],
    },

    // ------------------------------------------------------------------- Contact
    contact: {
      meta: { title: 'Kontakt — REVAI' },
      hero: { eyebrow: 'Kontakt', heading: 'Kontaktujte nás', sub: 'Jsme tu pro vás — odpovíme do 24 hodin', cta: 'Napište nám' },
      teamHeading: 'Náš tým',
      team: [
        { name: 'Jan Rehberger', role: 'Technical support & AI Automation', phone: '+420 608 024 655', phoneHref: '+420608024655', email: 'j.rehberger@automatizace-ai.cz' },
        { name: 'Dominik Valter', role: 'Sales Representative & AI Automation', phone: '+420 776 433 955', phoneHref: '+420776433955', email: 'd.valter@automatizace-ai.cz' },
      ],
      infoHeading: 'Kontaktní informace',
      infoIntro: 'Rádi si s vámi sjednáme nezávaznou schůzku a pomůžeme vám najít ideální řešení pro vaše podnikání.',
      cards: {
        emailLabel: 'Email', email: 'info@automatizace-ai.cz', emailNote: 'Odpovídáme do 24 hodin',
        phoneLabel: 'Telefon', phone: '+420 608 024 655', phoneHref: '+420608024655', phoneNote: 'Po–Pá: 9:00 – 18:00',
        addressLabel: 'Adresa', address: 'nám. Svobody 210/18, 669 02 Znojmo 1, Česká republika',
        hoursLabel: 'Pracovní doba', hours: ['Pondělí – Pátek: 9:00 – 18:00', 'Sobota – Neděle: Dle předchozí domluvy', 'Podpora 24/7 pro klienty'],
      },
      quickHeading: 'Rychlá odpověď na vaše dotazy',
      quickBody: 'Máte rychlý dotaz? Použijte náš kontaktní formulář a odpovíme do 24 hodin.',
      quickCta: 'Rezervovat konzultaci',
      form: {
        heading: 'Napište nám',
        name: 'Jméno a příjmení', namePh: 'Jan Novák',
        email: 'Email', emailPh: 'jan@firma.cz',
        phone: 'Telefon', phonePh: '+420 123 456 789',
        company: 'Název firmy', companyPh: 'Moje firma s.r.o.',
        serviceLabel: 'Jaká služba Vás zajímá?',
        serviceOptions: ['Vyberte službu', 'Hlasoví asistenti', 'Automatizace procesů', 'Tvorba moderních webů', 'AI App Development', 'Konzultace', 'Jiné'],
        message: 'Zpráva', messagePh: 'Popište nám vaše potřeby a cíle...',
        submit: 'Odeslat zprávu', submitting: 'Odesílání...',
        success: 'Zpráva byla úspěšně odeslána! Ozveme se vám co nejdříve.',
        error: 'Nepodařilo se odeslat zprávu. Zkuste to prosím znovu nebo nás kontaktujte přímo.',
        gdpr: 'Odesláním formuláře souhlasíte se <strong>zpracováním osobních údajů</strong>',
      },
    },

    // ---------------------------------------------------------------------- GDPR
    gdpr: {
      meta: { title: 'GDPR a bezpečnost — REVAI' },
      badge: 'Ochrana osobních údajů',
      heading: 'GDPR <span class="hl">a bezpečnost</span>',
      desc: 'Transparentní informace o tom, jak zpracováváme a chráníme vaše osobní údaje v souladu s nařízením GDPR.',
      updated: 'Poslední aktualizace: 4. 11. 2025',
      backLink: 'Zpět na hlavní stránku',
      sections: [
        { num: '01', title: 'Správci osobních údajů', body: '<p>Správci osobních údajů jsou:</p><ul><li><strong>Jan Rehberger</strong> — IČO: 05013500, Rooseveltova 1085/45, 669 02 Znojmo, ČR — j.rehberger@automatizace-ai.cz</li><li><strong>Dominik Valter</strong> — IČO: 08247731, U Brány 456/8, 669 02 Znojmo, ČR — d.valter@automatizace-ai.cz</li></ul><p>Správci zpracovávají osobní údaje společně a dle dohody mezi nimi v souladu s GDPR a zákonem č. 110/2019 Sb. Správci nemají jmenovaného pověřence pro ochranu osobních údajů.</p>' },
        { num: '02', title: 'Účely zpracování osobních údajů', body: '<p>Osobní údaje jsou zpracovávány pouze v nezbytném rozsahu pro tyto účely:</p><ul><li>Vyřízení poptávky odeslané prostřednictvím kontaktního formuláře</li><li>Domluva schůzky se zájemcem o službu a následná komunikace</li><li>Příprava nabídky, uzavření smlouvy a vystavení faktury</li><li>Zasílání newsletteru (pouze po udělení souhlasu)</li></ul><p>Webové stránky jsou prezentativního charakteru a neslouží k přímému uzavírání smluv ani k nákupům.</p>' },
        { num: '03', title: 'Právní základ zpracování', body: '<ul><li><strong>Oprávněného zájmu</strong> — komunikace se zájemcem, odpověď na dotaz z formuláře</li><li><strong>Souhlasu</strong> — v případě odběru newsletteru</li></ul><p>Souhlas lze kdykoli odvolat kliknutím na odkaz pro odhlášení v e-mailu nebo zasláním žádosti na kontaktní adresu správce.</p>' },
        { num: '04', title: 'Rozsah zpracovávaných údajů', body: '<p>Zpracovávány jsou pouze údaje, které uživatel dobrovolně poskytne prostřednictvím kontaktního formuláře: jméno a příjmení, e-mailová adresa, nepovinně telefonní číslo, název firmy a text zprávy.</p>' },
        { num: '05', title: 'Příjemci osobních údajů', body: '<p>K osobním údajům mají přístup pouze správci, Jan Rehberger a Dominik Valter. Zprávy z kontaktního formuláře jsou doručovány na e-mailové schránky provozované společností Google (Gmail / Workspace), která je v pozici zpracovatele údajů a dodržuje standardní smluvní doložky EU.</p>' },
        { num: '06', title: 'Doba uchování osobních údajů', body: '<p>Osobní údaje jsou uchovávány pouze po dobu nezbytně nutnou k vyřízení poptávky a následné komunikace. Pokud z kontaktování nevznikne další spolupráce, údaje jsou po ukončení komunikace odstraněny. U newsletteru jsou údaje uchovávány do doby, než uživatel svůj souhlas odvolá.</p>' },
        { num: '07', title: 'Práva subjektů údajů', body: '<p>Každá osoba, jejíž údaje jsou zpracovávány, má právo:</p><ul><li>Na přístup ke svým údajům</li><li>Na opravu nebo výmaz</li><li>Na omezení zpracování, přenositelnost a vznesení námitky</li><li>Podat stížnost u dozorového orgánu (Úřad pro ochranu osobních údajů)</li></ul><p>Kontakt: j.rehberger@automatizace-ai.cz | d.valter@automatizace-ai.cz</p>' },
        { num: '08', title: 'Přenos osobních údajů mimo EU', body: '<p>Naše webové stránky jsou hostovány prostřednictvím služby Netlify (USA). Přenos dat mimo EU probíhá pouze v nezbytném rozsahu a na základě standardních smluvních doložek schválených Evropskou komisí. E-mailová komunikace probíhá přes Google Workspace (Gmail), který rovněž dodržuje GDPR a uplatňuje stejný právní rámec pro přenos dat.</p>' },
        { num: '09', title: 'Zabezpečení osobních údajů', body: '<p>Veškeré osobní údaje jsou chráněny pomocí moderních technických a organizačních opatření.</p><ul><li><strong>HTTPS</strong> — Zabezpečené šifrované připojení</li><li><strong>2FA</strong> — Dvoufaktorové ověření e-mailů</li><li><strong>Minimální přístup</strong> — Pouze správci s oprávněním</li></ul>' },
        { num: '10', title: 'Cookies a analytické nástroje', body: '<p>V současné době nejsou na těchto webových stránkách používány žádné cookies ani analytické nástroje. V případě jejich aktivace bude tato sekce aktualizována v souladu s právními požadavky.</p>' },
      ],
    },
  },

  en: {
    // ---------------------------------------------------------------- Voice agents
    voice: {
      meta: { title: 'AI Voice Assistant — REVAI' },
      hero: {
        eyebrow: 'AI voice assistant',
        heading: 'A voice assistant that <span class="hl">handles every call.</span>',
        body: 'An intelligent voice assistant that holds natural conversations and handles hundreds of calls at once. It processes requests, connects systems and saves time for your team and customers.',
        cta1: 'Try the assistant',
        cta2: 'View pricing',
      },
      handles: {
        eyebrow: 'What the assistant handles',
        heading: 'Key capabilities of the voice assistant',
        cards: [
          { title: 'Natural conversation', desc: 'Advanced language processing delivers smooth, human-sounding communication — no robotic phone menus.' },
          { title: 'Customer support', desc: 'Answers FAQs, resolves common requests and seamlessly transfers to a live operator when needed.' },
          { title: 'Concurrent calls', desc: 'Handles dozens of calls at once — no waiting queues and no overloading your team.' },
          { title: 'System integration', desc: 'Connects to the tools you already use — booking systems, CRM or your calendar.' },
          { title: 'Transcription & summary', desc: 'Every call is transcribed and summarised — outputs are easy to find or use for reporting.' },
          { title: 'Voice personalization', desc: 'Choose a male or female voice and match the tone of communication to your brand.' },
        ],
      },
      why: {
        eyebrow: 'Why it matters',
        heading: 'Availability, savings and an edge in one',
        items: [
          { title: '24/7 availability', desc: 'Your customers can reach you anytime — outside business hours, on weekends and holidays.' },
          { title: 'Lower costs', desc: 'We don’t just build a system — we build your new AI employee. Less routine, significant time savings.' },
          { title: 'Development & innovation', desc: 'We track trends, fine-tune models and ship features that keep you ahead of the competition.' },
        ],
        stats: [
          { value: '24/7', label: 'Customers reach you anytime' },
          { value: '60%', label: 'Cost savings — less routine' },
          { value: '10+', label: 'Concurrent calls' },
        ],
      },
      process: {
        eyebrow: 'The process',
        heading: 'From consultation to launch',
        steps: [
          { num: '01', title: 'Consultation', desc: 'We discuss your needs, agent style and features — we define the exact use case.' },
          { num: '02', title: 'Development', desc: 'We build the voice assistant to your specification and fine-tune the details.' },
          { num: '03', title: 'Testing', desc: 'We test the agent together so you are fully satisfied with the final result.' },
          { num: '04', title: 'Live launch', desc: 'We deploy the agent, optimise, deliver regular reports and expand features.' },
        ],
      },
      try: {
        eyebrow: 'Try it live',
        heading: 'Talk to our assistant',
        body: 'Have a call with our AI voice assistant — just press the button below.',
        tip: 'Tip: Calls run through your web browser. Make sure microphone access is enabled.',
        cta: 'Try the assistant',
      },
      cases: {
        eyebrow: 'Use cases',
        heading: 'Adapts to any type of business',
        items: [
          { title: 'Restaurants', desc: 'Phone orders, availability checks and delivery confirmation — handles peak times with ease.' },
          { title: 'Medical offices & clinics', desc: 'Appointment scheduling, confirmations and answers to common patient questions, 24/7.' },
          { title: 'E-commerce & support', desc: 'Shipment tracking, complaints and product questions — fast answers lift conversion.' },
          { title: 'Real estate', desc: 'Lead qualification, viewing bookings and transfer to an agent — faster response to leads.' },
          { title: 'Fitness & wellness', desc: 'Class booking, membership management and availability questions — callers never wait.' },
          { title: 'Hotels & accommodation', desc: 'Room bookings, stay confirmations and date changes — integrated with your booking system or CRM.' },
        ],
        boxHeading: 'Didn’t find your industry?',
        boxBody: 'Our AI voice assistants adapt to any type of business — let’s discuss it in a consultation.',
        boxCta: 'Get in touch',
      },
    },

    // ----------------------------------------------------------- Process automation
    automation: {
      meta: { title: 'Process Automation — REVAI' },
      hero: {
        eyebrow: 'Process automation',
        heading: 'Internal workflows that <span class="hl">run themselves.</span>',
        body: 'AI workflows on top of your systems — automatically processing emails and documents, cutting routine admin and connecting the tools you already use.',
        cta1: 'Free consultation',
        cta2: 'View pricing',
      },
      automate: {
        eyebrow: 'What we automate',
        heading: 'Where automation saves the most',
        cards: [
          { title: 'Document processing', desc: 'Documents are automatically read, sorted and prepared for use across your systems.' },
          { title: 'Email & internal communication', desc: 'AI sorts messages by priority, drafts responses and creates tasks according to your internal rules.' },
          { title: 'Onboarding & change agenda', desc: 'Automatic handover of information, document checks and the launch of follow-up workflows.' },
          { title: 'Control & compliance', desc: 'Automatic validation of data and procedures against your rules and internal policies.' },
          { title: 'Decision support', desc: 'Automatic preparation of reports and materials so your team decides on current data.' },
          { title: 'Centralised know-how', desc: 'Company knowledge is used systematically across processes — nothing gets lost.' },
        ],
      },
      workflows: {
        eyebrow: 'Typical workflows',
        heading: 'Automation for every department',
        items: [
          { title: 'HR & personnel', desc: 'Automating onboarding, employee changes and checks of personnel documents.' },
          { title: 'Sales & quotations', desc: 'Preparing price quotes and working with product data and materials.' },
          { title: 'IT & technical', desc: 'Processing technical documentation and managing change requests.' },
          { title: 'Legal & compliance', desc: 'Extracting contracts, checking terms and preparing legal materials.' },
          { title: 'Management & reporting', desc: 'Preparing reports, tracking KPIs and an overview of process performance.' },
          { title: 'Internal process support', desc: 'Processing requests and preparing responses according to internal rules.' },
        ],
      },
      connect: {
        eyebrow: 'How systems connect',
        heading: 'A layer over your existing infrastructure',
        items: [
          { title: 'Connects to your systems', desc: 'AI works on top of the tools you already use — via APIs, integrations and existing data stores.' },
          { title: 'One flow, one output', desc: 'Scattered steps merge into a single automated workflow with a verified output.' },
          { title: 'Respects your processes', desc: 'Automation honours permissions, internal policies and the logic you already have in place.' },
        ],
      },
      process: {
        eyebrow: 'The process',
        heading: 'From analysis to deployment',
        steps: [
          { num: '01', title: 'Process analysis', desc: 'We analyse internal workflows, identify automatable steps and define the target state.' },
          { num: '02', title: 'Design & configuration', desc: 'We design the AI workflow, set up rules, connect systems and prepare the automation.' },
          { num: '03', title: 'Pilot operation', desc: 'We verify the automation on real data and fine-tune exceptions and rules.' },
          { num: '04', title: 'Deployment & optimisation', desc: 'We go live, monitor performance and gradually expand to further processes.' },
        ],
      },
      outcomes: {
        eyebrow: 'Outcomes',
        heading: 'What you gain',
        items: [
          'Less routine admin and more time for valuable work.',
          'No more manual searching — the verified output comes to you.',
          'Processes run by your rules, permissions and compliance.',
          'The system works with current data and keeps improving.',
        ],
      },
    },

    // ---------------------------------------------------------------- AI app dev
    aiapp: {
      meta: { title: 'AI App Development — REVAI' },
      hero: {
        eyebrow: 'AI app development',
        heading: 'Custom AI applications <span class="hl">built around you.</span>',
        body: 'Need a unique AI application? We design and build a tailored solution — from prototype to production, connected to your systems and data.',
        cta1: 'Let’s talk about your project',
        cta2: 'View pricing',
      },
      build: {
        eyebrow: 'What we build',
        heading: 'AI applications that solve real problems',
        cards: [
          { title: 'Intelligent tools', desc: 'AI applications that think with you — from data processing to decision logic in routine steps.' },
          { title: 'Connected systems', desc: 'AI decides what happens next — approves a request, evaluates content or passes data onward.' },
          { title: 'Apps on top of data', desc: 'We unify sources, APIs and company tools into one environment that connects and surfaces your data.' },
          { title: 'Simpler workflows', desc: 'From smart forms to assistants that help with decisions and everyday communication.' },
        ],
      },
      cases: {
        eyebrow: 'Use cases',
        heading: 'Where custom AI makes sense',
        items: [
          { title: 'Internal AI tools', desc: 'Custom apps for your team — data processing, search and decision support in one place.' },
          { title: 'AI assistants & chatbots', desc: 'Conversational interfaces over your data and processes, available to customers and staff.' },
          { title: 'Document processing', desc: 'Extraction, classification and summarisation of documents with verified output into your systems.' },
          { title: 'Data apps & dashboards', desc: 'Overviews and apps that connect fragmented data and turn it into actionable decisions.' },
        ],
      },
      prototype: {
        eyebrow: 'From prototype to production',
        heading: 'Prove the value before you invest',
        body: 'We start with a fast prototype that shows direction and value. Features grow gradually based on real feedback — no rewrites and a scalable architecture.',
        checklist: [
          'A fast prototype that proves value before you invest in the full build.',
          'Gradual feature expansion based on real user feedback.',
          'Clean, maintainable code and an architecture ready to scale.',
          'A smooth move from prototype to production without rewrites.',
        ],
      },
      integrations: {
        eyebrow: 'Integrations & data',
        heading: 'Connected, current and secure',
        items: [
          { title: 'Integration with your systems', desc: 'We connect the app to the tools you already use — via APIs, webhooks and existing storage.' },
          { title: 'Working with your data', desc: 'AI integrates multiple information sources into one environment and works with current data.' },
          { title: 'Safe data handling', desc: 'We respect permissions, privacy and internal policies — security is part of the design.' },
        ],
      },
      process: {
        eyebrow: 'The process',
        heading: 'From idea to launch',
        steps: [
          { num: '01', title: 'Planning', desc: 'We define the goal, users and data sources and draft the first set of features and scenarios.' },
          { num: '02', title: 'Design & prototype', desc: 'We design UX/UI and the user flow, build a prototype and integrate AI models.' },
          { num: '03', title: 'Build & testing', desc: 'We refine the highest-value features and test model accuracy and AI responses.' },
          { num: '04', title: 'Launch & care', desc: 'We deploy the app, monitor performance and provide ongoing support and optimisation.' },
        ],
        boxHeading: 'Have an idea for an AI app?',
        boxBody: 'Let’s discuss the goal, the data and the first features in a free consultation.',
        boxCta: 'Let’s talk',
      },
    },

    // ------------------------------------------------------------------- Pricing
    pricing: {
      meta: { title: 'Pricing — REVAI' },
      hero: { eyebrow: 'Pricing', heading: 'Service Pricing' },
      nav: ['Voice assistant', 'Process automation', 'Modern Website Development', 'AI App Development'],
      ctaLabel: 'Free consultation',
      voice: {
        heading: 'Monthly packages',
        intro: 'Voice assistants are offered as monthly packages. Prices are indicative — the final price is confirmed after an initial consultation and scope specification.',
        packages: [
          {
            name: 'Basic',
            price: 'from CZK 3,900 / month',
            desc: 'A simple assistant for FAQs and basic call intake.',
            features: ['Simple voice assistant', 'Answers from a knowledge base', 'One language', 'Ideal for FAQs and simple intake', 'Basic monthly management and support'],
          },
          {
            name: 'Business',
            badge: 'Recommended',
            featured: true,
            price: 'from CZK 7,900 / month',
            desc: 'More advanced call flows connected to your systems.',
            features: ['Up to 2 integrations (API, calendar, booking, internal system)', 'Two languages', 'More advanced call flows', 'Higher level of SLA support', 'Monthly management and optimization'],
          },
          {
            name: 'Premium',
            price: 'from CZK 15,900 / month',
            desc: 'For higher call volume and multi-process deployment.',
            features: ['Up to 4 integrations', 'CRM connection', 'Up to 5 languages', 'Advanced workflows', 'Priority SLA and support'],
          },
        ],
        usageNote: 'Operating usage costs for the calls themselves are not included in the monthly package. The per-minute operating cost usually ranges around CZK 3–6/min depending on usage, model and voice setup, and provider costs. This is an estimate, not a guaranteed price.',
        disclaimer: 'Prices are indicative and depend on the specific solution and scope of features. We will prepare a final price quote after the initial meeting.',
      },
      automation: {
        heading: 'Process automation',
        intro: 'One-time implementation and monthly management. Prices are indicative — the exact scope and final price are confirmed after an initial consultation.',
        benefits: ['Time savings', 'System integration', 'Secure access', 'Continuous improvement'],
        packages: [
          { name: 'Starter', title: 'Starter automation', features: ['1–2 automations', 'Essential integrations', 'Standard SLA'], price: 'from CZK 23,900 (one-time)', priceSub: 'Management from CZK 2,150 / month' },
          { name: 'Business', title: 'Business automation', badge: 'Recommended', featured: true, features: ['Multiple automations and integrations', 'Premium SLA', 'Monitoring and reporting'], price: 'from CZK 39,900 (one-time)', priceSub: 'Management from CZK 3,590 / month' },
          { name: 'Custom', title: 'Custom automation system', features: ['Complex processes and multiple systems', '24/7 SLA', 'On-prem option'], price: 'from CZK 88,900 (one-time)', priceSub: 'Management from CZK 7,900 / month' },
        ],
        disclaimer: 'Prices are indicative and depend on the specific solution and scope of functions. The exact scope and final price are confirmed after an initial consultation.',
      },
      web: {
        heading: 'Project tiers',
        intro: 'Pick a tier based on your goal. The final price always depends on the project scope.',
        badge: 'Recommended',
        prices: ['from CZK 12,900', 'from CZK 27,900', 'from CZK 44,900'],
        disclaimer: 'Prices are indicative. Monthly maintenance can be included depending on the agreed scope. The final price is confirmed after a consultation and specification of the brief.',
      },
      aiapp: {
        heading: 'AI App Development',
        intro: 'From idea to fully functional AI application – tailored to your data, processes, and goals',
        cta: 'Get exact calculation',
        types: [
          { name: 'MVP / Starter Project', subtitle: 'Perfect for the first version of your idea', desc: 'Rapid development of a simple AI application or prototype for concept validation. Includes basic logic, API integration, and testing environment.', priceNote: 'Price based on project scope – determined after a brief consultation.' },
          { name: 'Advanced AI Application', subtitle: 'Complete solution integrated with your systems', desc: 'Development of a robust application with user interface, RAG components, data integrations, and administration. Ideal for companies wanting to integrate AI into daily processes.', priceNote: 'Price based on project scope – custom proposal after initial meeting.' },
          { name: 'Enterprise Solution', subtitle: 'Comprehensive development for large organizations', desc: 'Scalable AI solutions with emphasis on security, performance, and integration into internal infrastructure. Includes custom backend, SSO, multiple modules, monitoring, and reporting.', priceNote: 'Price based on project scope – we prepare a custom offer after needs analysis.' },
        ],
        disclaimer: 'Every AI project is unique. After a brief consultation, we will prepare a solution proposal, timeline, and cost estimate – completely non-binding.',
      },
    },

    // ------------------------------------------------------------------ Projects
    projects: {
      meta: { title: 'Projects — REVAI' },
      hero: { eyebrow: 'Our Work', heading: 'Projects', sub: 'A showcase of real solutions we delivered to clients across industries.' },
      linkText: 'View project',
      loadMore: 'Load more projects',
      items: [
        { tag: 'AI chatbot', title: 'Automating patient communication with an AI chatbot', desc: 'An AI chatbot that automatically responds to patients, works with up-to-date information, and significantly reduces the workload at the reception.' },
        { tag: 'Voice AI', title: 'Automating phone communication for a golf resort with a voice AI assistant', desc: 'A voice AI assistant that handles calls, provides information, and processes reservations connected to existing systems.' },
        { tag: 'Voice AI', title: 'Voice AI assistant for patient communication in a psychiatric hospital', desc: 'A voice AI assistant that answers patient calls without waiting and structures their requests for staff.' },
        { tag: 'Automation', title: 'Automating document processing and editing with AI', desc: 'An automation system that bulk-edits documents according to defined rules, saving dozens of hours of manual work.' },
        { tag: 'AI system', title: 'Building and automating websites with AI in a matter of hours', desc: 'A website built in hours, connected to existing systems, ready for sales and marketing.' },
        { tag: 'Automation', title: 'Automated outbound system for booking meetings in the e-commerce segment', desc: 'A system that finds target companies, personalizes outreach, and fills the sales calendar with meetings.' },
        { tag: 'Automation', title: 'Automating email communication in Microsoft 365 with AI', desc: 'An AI system that sorts emails, drafts replies, and processes attachments.' },
        { tag: 'AI system', title: 'Internal AI assistant for working with company documents and knowledge', desc: 'An AI assistant that gives employees access to company knowledge based on their role.' },
      ],
    },

    // ---------------------------------------------------------------- References
    references: {
      meta: { title: 'References — REVAI' },
      hero: { eyebrow: 'References', heading: 'Our client references' },
      stats: [
        { value: '20+', label: 'Satisfied clients' },
        { value: '3,000+', label: 'Hours saved monthly' },
        { value: '98%', label: 'Satisfaction rate' },
        { value: '100%', label: 'Individual approach' },
      ],
      resultsHeading: 'Measurable results',
      cases: [
        {
          company: 'AGE CENTRUM',
          industry: 'Outpatient healthcare facility in Olomouc',
          contactName: 'Mgr. Jakub MALOTA, MBA',
          contactRole: 'Director, Managing Director',
          testimonial: 'At the reception, we were considering whether to hire a new person or try an AI assistant. Today, the AI Voice Agent from AMAI handles over 850+ calls per month — medication orders, patient inquiries, and new registrations. The nurse has more time for patient care and reception operations run more smoothly.',
          results: [
            { value: '95%', label: 'Number of processed requests', detail: '95% of calls resolved without need for transfer' },
            { value: '30h+', label: 'Human labor savings', detail: 'Dozens of hours of routine work per month converted to automation' },
            { value: '3s', label: 'Average response time', detail: 'Average response within 3 seconds' },
            { value: '99.9%', label: 'Availability', detail: '99.9% operational availability' },
          ],
        },
        {
          company: 'NÁSKOK',
          industry: 'Regeneration studio',
          contactName: 'Ing. Štěpán Wagner Ph.D.',
          contactRole: 'Managing Director',
          testimonial: 'The chatbot from AMAI helps us speed up communication with customers – it answers frequent questions about specific services and information. Customers get a response within seconds.',
          results: [
            { value: '70%', label: 'Queries solved by chatbot independently' },
            { value: '3s', label: 'Response within 3s' },
            { value: '24/7', label: 'Availability' },
          ],
        },
        {
          company: 'ŠIMA MASÁŽE',
          industry: 'Massage Znojmo',
          contactName: 'Šimon Machala',
          contactRole: 'Masseur',
          testimonial: 'I was looking for a simple automation to help me secure a steady stream of new clients. What previously took over half a year, the guys at REVAI delivered in just a few days. Thanks!',
          results: [
            { value: '100%', label: 'Approach' },
          ],
        },
        {
          company: 'ROYAL BEROUN GOLF CLUB',
          industry: 'Golf club in Czech Republic',
          contactName: 'Vojtěch Matějček',
          contactRole: 'Authorized Representative',
          testimonial: 'We wanted our team to focus more on our guests and less on routine phone calls. Today, the AI voice assistant from AMAI handles hotel and golf reservations and answers frequently asked questions. Our reception runs smoothly, and guests get through faster.',
          results: [
            { value: '93%', label: 'Number of processed requests' },
            { value: '40h', label: 'Human labor savings' },
            { value: '3s', label: 'Average response time' },
            { value: '2', label: 'Languages' },
          ],
        },
      ],
    },

    // --------------------------------------------------------------------- Blog
    blog: {
      meta: { title: 'Blog — REVAI' },
      hero: { eyebrow: 'Blog', heading: 'AI automation articles', sub: 'Discover the latest trends and insights from the world of artificial intelligence' },
      loadMore: 'Load more articles',
      readMore: 'Read more',
      items: [
        { title: 'Google introduces Gemini 2.5 with extended context', category: 'AI Trends', date: 'January 18, 2026', readTime: '5 min read', excerpt: 'Google announced an update to the Gemini 2.5 model that significantly expands context capabilities and improves handling of multimodal inputs. The new version focuses primarily on stability and accuracy for long documents and analytical tasks.' },
        { title: 'OpenAI introduces GPT-5 for enterprise deployment', category: 'AI Trends', date: 'February 6, 2026', readTime: '6 min read', excerpt: 'OpenAI has introduced a new generation of the GPT-5 model focused on enterprise environments. The new version brings significantly improved handling of long context, higher response accuracy, and more stable performance when automating complex workflows.' },
        { title: 'DeepSeek releases V3.1-Terminus', category: 'AI Trends', date: 'August 12, 2025', readTime: '5 min read', excerpt: 'DeepSeek introduced an updated version of its V3.1 model, designated as Terminus. This release doesn’t focus on new features, but on significant improvements to stability, reliability, and output consistency.' },
        { title: 'ByteDance introduces Kling 2.5: 2K video model', category: 'AI Trends', date: 'September 23, 2025', readTime: '6 min read', excerpt: 'ByteDance introduced a new version of its open-source video generation model — Kling 2.5. The model brings a level of quality, consistency, and control that approaches top proprietary systems.' },
        { title: 'Google unifies its AI tools', category: 'AI Trends', date: 'October 12, 2025', readTime: '7 min read', excerpt: 'Google completely overhauled its AI Studio development environment and combined all major generative models into one unified interface.' },
        { title: 'Anthropic introduces Claude Haiku 4.5', category: 'AI Trends', date: 'September 1, 2025', readTime: '8 min read', excerpt: 'Anthropic introduced the new Claude Haiku 4.5 model, pushing the boundaries of performance and efficiency. The goal is clear — eliminate the need to choose between speed, cost, and intelligence.' },
        { title: 'Small but brilliant - new TRM model', category: 'AI Trends', date: 'July 24, 2025', readTime: '5 min read', excerpt: 'The new Tiny Recursive Model (TRM), created by a researcher from Samsung, shows that AI performance doesn’t have to depend only on size.' },
        { title: 'OpenAI takes Codex to a new level', category: 'AI Trends', date: 'June 20, 2025', readTime: '6 min read', excerpt: 'OpenAI introduced a significant upgrade to the Codex model, transforming it from a mere code completion tool into an autonomous development agent.' },
      ],
    },

    // ------------------------------------------------------------------- Contact
    contact: {
      meta: { title: 'Contact — REVAI' },
      hero: { eyebrow: 'Contact', heading: 'Contact Us', sub: 'We are here for you — we respond within 24 hours', cta: 'Write to us' },
      teamHeading: 'Our team',
      team: [
        { name: 'Jan Rehberger', role: 'Technical support & AI Automation', phone: '+420 608 024 655', phoneHref: '+420608024655', email: 'j.rehberger@automatizace-ai.cz' },
        { name: 'Dominik Valter', role: 'Sales Representative & AI Automation', phone: '+420 776 433 955', phoneHref: '+420776433955', email: 'd.valter@automatizace-ai.cz' },
      ],
      infoHeading: 'Contact information',
      infoIntro: 'We will be happy to arrange a non-binding meeting with you and help you find the ideal solution for your business.',
      cards: {
        emailLabel: 'Email', email: 'info@automatizace-ai.cz', emailNote: 'We respond within 24 hours',
        phoneLabel: 'Phone', phone: '+420 608 024 655', phoneHref: '+420608024655', phoneNote: 'Mon–Fri: 9:00 AM – 6:00 PM',
        addressLabel: 'Address', address: 'nám. Svobody 210/18, 669 02 Znojmo 1, Czech Republic',
        hoursLabel: 'Working hours', hours: ['Monday – Friday: 9:00 AM – 6:00 PM', 'Saturday – Sunday: By appointment', '24/7 support for clients'],
      },
      quickHeading: 'Quick answer to your questions',
      quickBody: 'Have a quick question? Use our contact form and we will respond within 24 hours.',
      quickCta: 'Book consultation',
      form: {
        heading: 'Write to us',
        name: 'Full name', namePh: 'John Doe',
        email: 'Email', emailPh: 'john@company.com',
        phone: 'Phone', phonePh: '+420 123 456 789',
        company: 'Company name', companyPh: 'My Company Ltd.',
        serviceLabel: 'Which service are you interested in?',
        serviceOptions: ['Select service', 'Voice assistants', 'Process automation', 'Modern Website Development', 'AI App Development', 'Consultation', 'Other'],
        message: 'Message', messagePh: 'Describe your needs and goals...',
        submit: 'Send message', submitting: 'Sending...',
        success: 'Message sent successfully! We will get back to you as soon as possible.',
        error: 'Failed to send message. Please try again or contact us directly.',
        gdpr: 'By submitting the form, you agree to <strong>personal data processing</strong>',
      },
    },

    // ---------------------------------------------------------------------- GDPR
    gdpr: {
      meta: { title: 'GDPR & Security — REVAI' },
      badge: 'Personal Data Protection',
      heading: 'GDPR <span class="hl">& Security</span>',
      desc: 'Transparent information on how we process and protect your personal data in compliance with GDPR.',
      updated: 'Last updated: November 4, 2025',
      backLink: 'Back to homepage',
      sections: [
        { num: '01', title: 'Data Controllers', body: '<p>The data controllers are:</p><ul><li><strong>Jan Rehberger</strong> — ID: 05013500, Rooseveltova 1085/45, 669 02 Znojmo, CZ — j.rehberger@automatizace-ai.cz</li><li><strong>Dominik Valter</strong> — ID: 08247731, U Brány 456/8, 669 02 Znojmo, CZ — d.valter@automatizace-ai.cz</li></ul><p>The controllers process personal data jointly and in accordance with GDPR and Act No. 110/2019 Coll. The controllers do not have a designated Data Protection Officer.</p>' },
        { num: '02', title: 'Purposes of Personal Data Processing', body: '<p>Personal data is processed only to the extent necessary for these purposes:</p><ul><li>Processing inquiries submitted through the contact form</li><li>Arranging meetings with interested parties and subsequent communication</li><li>Preparing offers, concluding contracts, and issuing invoices</li><li>Sending newsletters (only with consent)</li></ul><p>The website is presentational in nature and does not serve for direct contract conclusion or purchases.</p>' },
        { num: '03', title: 'Legal Basis for Processing', body: '<ul><li><strong>Legitimate interest</strong> — communication with interested parties, responding to form inquiries</li><li><strong>Consent</strong> — in case of newsletter subscription</li></ul><p>Consent can be withdrawn at any time by clicking the unsubscribe link in the email or by sending a request to the controller’s contact address.</p>' },
        { num: '04', title: 'Scope of Processed Data', body: '<p>Only data voluntarily provided by the user through the contact form is processed: name and surname, email address, optionally phone number, company name, and message text.</p>' },
        { num: '05', title: 'Recipients of Personal Data', body: '<p>Personal data is accessed only by the controllers, Jan Rehberger and Dominik Valter. Messages from the contact form are delivered to email accounts operated by Google (Gmail / Workspace), which acts as a data processor and complies with EU standard contractual clauses.</p>' },
        { num: '06', title: 'Retention Period of Personal Data', body: '<p>Personal data is retained only for the time necessary to process the inquiry and subsequent communication. If no further cooperation arises from the contact, data is deleted after communication ends. For newsletters, data is retained until the user withdraws their consent.</p>' },
        { num: '07', title: 'Data Subject Rights', body: '<p>Every person whose data is processed has the right to:</p><ul><li>Access their data</li><li>Rectification or erasure</li><li>Restriction of processing, portability, and objection</li><li>File a complaint with the supervisory authority (Office for Personal Data Protection)</li></ul><p>Contact: j.rehberger@automatizace-ai.cz | d.valter@automatizace-ai.cz</p>' },
        { num: '08', title: 'Transfer of Personal Data Outside the EU', body: '<p>Our website is hosted through Netlify (USA). Data transfer outside the EU occurs only to the necessary extent and based on standard contractual clauses approved by the European Commission. Email communication runs through Google Workspace (Gmail), which also complies with GDPR and applies the same legal framework for data transfers.</p>' },
        { num: '09', title: 'Personal Data Security', body: '<p>All personal data is protected using modern technical and organizational measures.</p><ul><li><strong>HTTPS</strong> — Secure encrypted connection</li><li><strong>2FA</strong> — Two-factor email authentication</li><li><strong>Minimal access</strong> — Controllers only with authorization</li></ul>' },
        { num: '10', title: 'Cookies and Analytical Tools', body: '<p>Currently, no cookies or analytical tools are used on this website. If activated, this section will be updated in accordance with legal requirements.</p>' },
      ],
    },
  },
};
