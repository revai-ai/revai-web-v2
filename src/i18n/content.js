// REVAI — bilingual content. Single source of truth, transcribed from website-text-content.md.
// `cs` = Czech (default), `en` = English. Values containing markup are rendered as HTML.

import { pages } from './pages-content.js';

export const content = {
  cs: {
    ...pages.cs,
    meta: {
      title: 'REVAI — Automatizujeme procesy pomocí AI',
      langName: 'Čeština',
    },
    nav: {
      services: 'Služby',
      projects: 'Projekty',
      pricing: 'Ceník',
      blog: 'Blog',
      contact: 'Kontakt',
      cta: 'Nezávazná konzultace',
      servicesMenuLabel: 'Naše AI řešení',
      dropdown: [
        { label: 'Hlasoví asistenti', sub: 'Dostupnost 24/7' },
        { label: 'Automatizace procesů', sub: 'Propojení systémů' },
        { label: 'Tvorba moderních webů', sub: 'Konverzní struktura webu' },
        { label: 'AI App Development', sub: 'Škálovatelné řešení' },
      ],
    },
    hero: {
      eyebrow: 'AI Automatizace · AMAI',
      headline: 'Automatizujeme procesy <span class="hl">pomocí AI.</span>',
      sub: 'Zbavte se rutiny, zrychlete zákaznickou podporu i administrativu a zaměřte se na růst svého byznysu.',
      cta1: 'Rezervovat konzultaci',
      cta2: 'Naše AI řešení',
      visualLabel: 'Vyhrazeno pro 3D vizualizaci',
      visualSub: 'AI orchestrační vrstva',
      stats: [
        { value: '30+', label: 'Spokojených klientů' },
        { value: '4 000+', label: 'Hodin ušetřeno měsíčně' },
        { value: '98 %', label: 'Míra spokojenosti' },
        { value: '100 %', label: 'Individuální přístup' },
      ],
    },
    social: {
      label: 'Pracujeme s ověřenými systémy',
    },
    story: {
      eyebrow: 'Cesta automatizace',
      heading: 'Od chaosu k měřitelným výsledkům',
      scenes: [
        {
          num: '01',
          tag: 'Chaos',
          title: 'Manuální práce<br>zahlcuje váš tým.',
          body: 'Fragmentované toky, přerušené procesy, nesetříděné vstupy. Každý den stejná rutina bez výsledku.',
        },
        {
          num: '02',
          tag: 'Třídění',
          title: 'AI ví, co má<br>přijít dál.',
          body: 'Každý vstup je okamžitě pochopen, klasifikován a nasměrován. Nic se neztratí ve frontě.',
        },
        {
          num: '03',
          tag: 'Spuštění',
          title: 'Úkoly procházejí<br>automaticky workflow.',
          body: 'Jakmile je vstup nasměrován, procesy běží samy. Bez čekání, bez ručního přeposílání.',
        },
        {
          num: '04',
          tag: 'Propojení',
          title: 'Vaše nástroje<br>pracují jako jeden celek.',
          body: 'CRM, e-mail, databáze, hlasová AI, propojené do jedné orchestrační vrstvy.',
        },
        {
          num: '05',
          tag: 'Výstupy',
          title: 'Rutina se mění<br>v měřitelné výsledky.',
          body: 'Ušetřený čas, čistá čísla a přehled, který vidíte od prvního dne.',
          cta: 'Rezervovat konzultaci',
        },
      ],
    },
    services: {
      eyebrow: 'Naše nabídka',
      heading: 'Naše AI řešení',
      link: 'Zjistit více',
      cta: 'Chci si nechat poradit',
      items: [
        {
          num: '01',
          title: 'AI hlasový asistent',
          desc: 'Inteligentní hlasový asistent, který vede přirozenou konverzaci a zvládne více hovorů současně. Aktivně vyřizuje požadavky, propojuje systémy a šetří čas vašemu týmu i zákazníkům.',
          benefits: ['Příchozí i odchozí hovory', 'Reálné napojení na vaše systémy', 'Dostupnost 24/7'],
        },
        {
          num: '02',
          title: 'Automatizace procesů',
          desc: 'AI vrstva nad vašimi systémy, která automatizuje e-maily, dokumenty, faktury a interní agendu. Propojuje CRM, účetnictví, interní nástroje, databáze, kalendáře, e-mail a API pro plynulý tok dat.',
          benefits: ['Automatické zpracování', 'Propojení systémů', 'Snížení rutiny'],
        },
        {
          num: '03',
          title: 'Tvorba moderních webů',
          desc: 'Moderní weby, landing pages a webové prezentace s prémiovým UI/UX, animacemi, přechody a konverzní strukturou. Weby, které srozumitelně sdělují vaši hodnotu a podporují konverze.',
          benefits: ['Prémiový UI/UX design', 'Animace a přechody na míru', 'Konverzní struktura webu'],
        },
        {
          num: '04',
          title: 'AI App Development',
          desc: 'Tvoříme chytrá AI řešení na míru vašim potřebám. Od interních nástrojů a automatizačních systémů po komplexní platformy, které propojí vaše procesy do jednoho celku.',
          benefits: ['Na míru vašemu byznysu', 'Integrace s vašimi systémy', 'Škálovatelné řešení'],
        },
      ],
    },
    webDev: {
      meta: { title: 'Tvorba moderních webů — REVAI' },
      hero: {
        eyebrow: 'Tvorba moderních webů',
        heading: 'Weby, která mají <span class="hl">hodnotu.</span>',
        body: 'Moderní weby, landing pages a webové prezentace s prémiovým UI/UX, animacemi, přechody a konverzní strukturou.',
        cta1: 'Nezávazná konzultace',
        cta2: 'Prohlédnout ceník',
      },
      build: {
        eyebrow: 'Co stavíme',
        heading: 'Od landing page po prémiový motion web',
        cards: [
          {
            title: 'Konverzní landing pages',
            desc: 'Stránky postavené kolem jediného cíle — kampaně, produkty a registrace s jasnou strukturou, která vede k akci.',
          },
          {
            title: 'Firemní weby a prezentace',
            desc: 'Reprezentativní weby, které budují důvěru — prémiový vzhled, čitelná architektura informací a vícejazyčnost.',
          },
          {
            title: 'Image-led scrollytelling',
            desc: 'Příběh značky vyprávěný obrazem a pohybem — stejná kvalita animací jako na tomto webu.',
          },
        ],
      },
      why: {
        eyebrow: 'Proč na tom záleží',
        heading: 'Design, výkon a konverze v jednom',
        items: [
          {
            title: 'Prémiový UI/UX design',
            desc: 'Každý detail je navržený — typografie, rytmus, kontrast i mikrointerakce. Web, který působí draze.',
          },
          {
            title: 'Výkon a udržitelnost',
            desc: 'Rychlé načítání, čistý kód a struktura, kterou lze snadno rozšiřovat a spravovat i po předání.',
          },
          {
            title: 'Konverzní struktura',
            desc: 'Obsah a CTA poskládané tak, aby návštěvníka přirozeně vedly k poptávce nebo rezervaci.',
          },
        ],
      },
      process: {
        eyebrow: 'Jak to probíhá',
        heading: 'Od nápadu ke spuštění',
        steps: [
          { num: '01', title: 'Strategie a obsah', desc: 'Vyjasníme cíl webu, cílovou skupinu a strukturu obsahu.' },
          { num: '02', title: 'Design UI/UX', desc: 'Navrhneme vizuál, typografii a pohyb v duchu vaší značky.' },
          { num: '03', title: 'Implementace', desc: 'Web postavíme čistě, responzivně a s ohledem na výkon.' },
          { num: '04', title: 'Spuštění a péče', desc: 'Nasadíme, otestujeme a předáme web připravený růst.' },
        ],
      },
      tiers: {
        eyebrow: 'Typické projekty',
        heading: 'Vyberte úroveň podle cíle',
        cta: 'Nezávazná konzultace',
        note: 'Konečná cena vždy vychází z rozsahu a cílů projektu — probereme je na konzultaci.',
        items: [
          {
            name: 'Landing / prezentační web',
            desc: 'Jednostránkový web nebo malá prezentace — ideální pro kampaně, produkty a ověření nápadu.',
            features: ['1–3 sekce / stránky', 'Responzivní design', 'Základní animace', 'Kontaktní formulář'],
          },
          {
            name: 'Business web',
            desc: 'Vícestránkový firemní web s blogem, službami a vícejazyčností — kompletní online prezentace.',
            badge: 'Nejoblíbenější',
            featured: true,
            features: ['Vícestránková struktura', 'CMS / správa obsahu', 'Vícejazyčnost (CZ/EN)', 'SEO základ a analytika'],
          },
          {
            name: 'Premium motion web',
            desc: 'Web s image-led scrollytellingem a propracovanými animacemi — maximální vizuální dojem.',
            features: ['Scroll-driven scény', 'Animace na míru', 'Prémiový UI/UX', 'Optimalizace výkonu'],
          },
        ],
      },
    },
    process: {
      eyebrow: 'Jak to probíhá',
      heading: 'Od prvního kontaktu po plně funkční automatizaci',
      durationLabel: 'Doba',
      deliverablesLabel: 'Výstupy',
      cta: 'Rezervovat konzultaci',
      steps: [
        {
          num: '01',
          title: 'Analýza & konzultace',
          desc: 'Probereme vaše potřeby a zjistíme, kde má automatizace největší přínos. Na základě zjištění připravíme návrh řešení i cenovou kalkulaci.',
          duration: '1–2 dny',
          deliverables: ['Analýza procesů', 'Návrh řešení', 'Cenová nabídka'],
        },
        {
          num: '02',
          title: 'Implementace řešení',
          desc: 'Na základě schváleného návrhu nastavíme řešení podle vašich potřeb. Propojíme je s vašimi systémy a zajistíme, aby vše fungovalo.',
          duration: '2–4 týdny',
          deliverables: ['Vývoj', 'Integrace systémů', 'Plně funkční AI systém'],
        },
        {
          num: '03',
          title: 'Optimalizace & růst',
          desc: 'Po nasazení sledujeme výkon a ladíme procesy. Pomáháme vám automatizaci dále rozšiřovat a zefektivňovat.',
          duration: 'Průběžně',
          deliverables: ['Měsíční reporty', 'Technická podpora', 'Rozšíření funkcí'],
        },
      ],
    },
    faq: {
      eyebrow: 'Časté otázky',
      heading: 'Často kladené otázky',
      bottom: 'Máte další otázky?',
      cta: 'Zeptat se na konzultaci',
      items: [
        {
          q: 'Jak dlouho trvá implementace AI automatizace?',
          a: 'Doba závisí na rozsahu projektu a integracích, které potřebujeme nastavit. V průměru trvá kompletní nasazení od 4 do 8 týdnů, od úvodní analýzy po spuštění do ostrého provozu.',
        },
        {
          q: 'Potřebuji k tomu technické znalosti?',
          a: 'Ne, o technickou stránku se staráme my. Naše AI řešení se napojí na vaše stávající systémy (např. CRM, e-shop, telefonní ústřednu nebo interní databázi) pomocí integrací.',
        },
        {
          q: 'Je to bezpečné? Co se stane s našimi daty?',
          a: 'Používáme ověřené a certifikované služby, které splňují evropské standardy ochrany dat a jsou v souladu s GDPR. Data zůstávají v bezpečném prostředí a jsou využívána pouze pro účely fungování vašeho řešení.',
        },
        {
          q: 'Jak probíhá spolupráce a implementace?',
          a: 'Začínáme analýzou vašich procesů, poté připravíme návrh řešení a cenovou nabídku. Po schválení nastavíme automatizaci, otestujeme ji a následně dlouhodobě sledujeme výkon i možnosti rozšíření.',
        },
        {
          q: 'Kolik to stojí a jak se cena určuje?',
          a: 'Cena se odvíjí od rozsahu projektu a počtu funkcí, které automatizujeme. Vždy připravujeme individuální nabídku. Menší projekty začínají už v řádu několika tisíc korun měsíčně.',
        },
        {
          q: 'Co když nám řešení nebude vyhovovat?',
          a: 'Jsme připraveni s vámi upravit řešení podle zpětné vazby. Dáváme důraz na konkrétní výsledky, pokud některé části systému fungují jinak, než očekáváte, upravíme je společně.',
        },
        {
          q: 'Jaké jsou hlavní přínosy pro firmu?',
          a: 'Automatizace pomáhá zkrátit reakční dobu, snížit náklady na rutinní obsluhu, zlepšit zákaznickou zkušenost a uvolnit kapacity vašeho týmu pro strategičtější práci.',
        },
      ],
    },
    book: {
      eyebrow: 'Konzultace zdarma',
      heading: 'Rezervujte si <span class="hl">konzultaci dnes.</span>',
      body: 'Vyberte si vhodný termín přímo v našem kalendáři. Konzultace je bezplatná a nezávazná.',
      cta: 'Rezervovat termín',
      illoLabel: 'Všechny vstupy → jeden výstup',
      out: 'OUT',
      streams: ['Voice', 'Email', 'Process', 'Docs'],
      checklist: [
        'Bez závazku',
        'Konzultace trvá 30 minut',
        'Konkrétní doporučení pro váš byznys',
        'Rychlá implementace, výsledky do týdnů',
      ],
    },
    footer: {
      tagline: 'Česká agentura na AI automatizaci — pomáháme firmám zvýšit efektivitu interních procesů.',
      servicesTitle: 'Služby',
      companyTitle: 'Společnost',
      legalTitle: 'Právní',
      contactTitle: 'Kontakt',
      services: ['Hlasoví asistenti', 'Automatizace procesů', 'Tvorba moderních webů', 'AI APP Development'],
      company: ['Reference', 'Ceník', 'Blog', 'Kontakt'],
      legal: ['GDPR', 'Bezpečnost'],
      legalNotice: 'IČO: 05013500 · Praha, Česká republika',
      rights: 'Všechna práva vyhrazena.',
    },
  },

  en: {
    ...pages.en,
    meta: {
      title: 'REVAI — We automate processes with AI',
      langName: 'English',
    },
    nav: {
      services: 'Services',
      projects: 'Projects',
      pricing: 'Pricing',
      blog: 'Blog',
      contact: 'Contact',
      cta: 'Free consultation',
      servicesMenuLabel: 'Our AI solutions',
      dropdown: [
        { label: 'Voice Assistants', sub: '24/7 availability' },
        { label: 'Process Automation', sub: 'System integration' },
        { label: 'Modern Website Development', sub: 'Conversion-focused structure' },
        { label: 'AI App Development', sub: 'Scalable solution' },
      ],
    },
    hero: {
      eyebrow: 'AI Automation · AMAI',
      headline: 'We automate processes <span class="hl">with AI.</span>',
      sub: 'Get rid of routine tasks, speed up customer support and administration, and focus on growing your business.',
      cta1: 'Book consultation',
      cta2: 'Our AI solutions',
      visualLabel: 'Reserved for 3D visual',
      visualSub: 'AI orchestration layer',
      stats: [
        { value: '30+', label: 'Satisfied clients' },
        { value: '4,000+', label: 'Hours saved monthly' },
        { value: '98%', label: 'Satisfaction rate' },
        { value: '100%', label: 'Individual approach' },
      ],
    },
    social: {
      label: 'We work with verified systems',
    },
    story: {
      eyebrow: 'The automation journey',
      heading: 'From chaos to measurable outcomes',
      scenes: [
        {
          num: '01',
          tag: 'Chaos',
          title: 'Manual work<br>overwhelms your team.',
          body: 'Fragmented flows, interrupted processes, unsorted inputs. The same routine every day without results.',
        },
        {
          num: '02',
          tag: 'Routing',
          title: 'AI knows what<br>should happen next.',
          body: 'Every input is instantly understood, classified and routed. Nothing gets lost in the queue.',
        },
        {
          num: '03',
          tag: 'Execution',
          title: 'Tasks move through<br>your workflow automatically.',
          body: 'Once routed, processes run on their own. No waiting, no manual forwarding.',
        },
        {
          num: '04',
          tag: 'Connected',
          title: 'Your tools start<br>working as one system.',
          body: 'CRM, email, database, voice AI, joined into one orchestration layer.',
        },
        {
          num: '05',
          tag: 'Output',
          title: 'Routine turns into<br>measurable outcomes.',
          body: 'Saved time, clean numbers, and clarity you can see from day one.',
          cta: 'Book consultation',
        },
      ],
    },
    services: {
      eyebrow: 'Our offer',
      heading: 'Our AI solutions',
      link: 'Learn more',
      cta: 'Get advice',
      items: [
        {
          num: '01',
          title: 'AI voice assistant',
          desc: 'Intelligent voice assistant that conducts natural conversations and handles multiple calls simultaneously. Actively processes requests, connects systems, and saves time for your team and customers.',
          benefits: ['Incoming & outgoing calls', 'Real integration with your systems', '24/7 availability'],
        },
        {
          num: '02',
          title: 'Process automation',
          desc: 'AI layer over your systems that automates emails, documents, invoices and internal agenda. Connects CRM, accounting, internal tools, databases, calendars, email and APIs for seamless data flow.',
          benefits: ['Automatic processing', 'System integration', 'Routine reduction'],
        },
        {
          num: '03',
          title: 'Modern Website Development',
          desc: 'Modern websites, landing pages and web presentations with premium UI/UX, motion, transitions and conversion-focused structure. Sites that clearly communicate your value and support conversion.',
          benefits: ['Premium UI/UX design', 'Custom motion and transitions', 'Conversion-focused structure'],
        },
        {
          num: '04',
          title: 'AI App Development',
          desc: 'We create smart AI solutions tailored to your needs. From internal tools and automation systems to comprehensive platforms that connect your processes into one unit.',
          benefits: ['Custom for your business', 'Integration with your systems', 'Scalable solution'],
        },
      ],
    },
    webDev: {
      meta: { title: 'Modern Website Development — REVAI' },
      hero: {
        eyebrow: 'Modern Website Development',
        heading: 'Websites that create <span class="hl">real value.</span>',
        body: 'Modern websites, landing pages and web presentations with premium UI/UX, motion, transitions and conversion-focused structure.',
        cta1: 'Free consultation',
        cta2: 'View pricing',
      },
      build: {
        eyebrow: 'What we build',
        heading: 'From landing pages to premium motion sites',
        cards: [
          {
            title: 'Conversion landing pages',
            desc: 'Pages built around a single goal — campaigns, products and sign-ups with a clear structure that drives action.',
          },
          {
            title: 'Business websites & presentations',
            desc: 'Representative sites that build trust — premium look, readable information architecture and multilingual support.',
          },
          {
            title: 'Image-led scrollytelling',
            desc: 'A brand story told through imagery and motion — the same animation quality you see on this site.',
          },
        ],
      },
      why: {
        eyebrow: 'Why it matters',
        heading: 'Design, performance and conversion in one',
        items: [
          {
            title: 'Premium UI/UX design',
            desc: 'Every detail is designed — typography, rhythm, contrast and micro-interactions. A site that feels premium.',
          },
          {
            title: 'Performance & maintainability',
            desc: 'Fast loading, clean code and a structure that is easy to extend and maintain long after handover.',
          },
          {
            title: 'Conversion-focused structure',
            desc: 'Content and CTAs arranged to naturally guide visitors toward an enquiry or a booking.',
          },
        ],
      },
      process: {
        eyebrow: 'The process',
        heading: 'From idea to launch',
        steps: [
          { num: '01', title: 'Strategy & content', desc: 'We clarify the goal of the site, the audience and the content structure.' },
          { num: '02', title: 'UI/UX design', desc: 'We design the visuals, typography and motion in the spirit of your brand.' },
          { num: '03', title: 'Implementation', desc: 'We build the site cleanly, responsively and with performance in mind.' },
          { num: '04', title: 'Launch & care', desc: 'We deploy, test and hand over a site that is ready to grow.' },
        ],
      },
      tiers: {
        eyebrow: 'Typical projects',
        heading: 'Pick a tier for your goal',
        cta: 'Free consultation',
        note: 'The final price always depends on the scope and goals of the project — we discuss them in a consultation.',
        items: [
          {
            name: 'Landing / presentation website',
            desc: 'Single-page site or small presentation — ideal for campaigns, products and validating an idea.',
            features: ['1–3 sections / pages', 'Responsive design', 'Essential animations', 'Contact form'],
          },
          {
            name: 'Business website',
            desc: 'Multi-page company site with blog, services and multilingual support — a complete online presence.',
            badge: 'Most popular',
            featured: true,
            features: ['Multi-page structure', 'CMS / content management', 'Multilingual (CZ/EN)', 'SEO basics & analytics'],
          },
          {
            name: 'Premium motion website',
            desc: 'Site with image-led scrollytelling and refined animations — maximum visual impact.',
            features: ['Scroll-driven scenes', 'Custom animations', 'Premium UI/UX', 'Performance optimization'],
          },
        ],
      },
    },
    process: {
      eyebrow: 'How it works',
      heading: 'From first contact to fully functional automation',
      durationLabel: 'Duration',
      deliverablesLabel: 'Deliverables',
      cta: 'Book consultation',
      steps: [
        {
          num: '01',
          title: 'Analysis & consultation',
          desc: 'We discuss your needs and identify where automation brings the greatest benefit. Based on findings, we prepare a solution proposal and price calculation.',
          duration: '1–2 days',
          deliverables: ['Process analysis', 'Solution proposal', 'Price quote'],
        },
        {
          num: '02',
          title: 'Solution implementation',
          desc: 'Based on the approved proposal, we set up the solution according to your needs. We connect it with your systems and ensure everything works.',
          duration: '2–4 weeks',
          deliverables: ['Development', 'System integration', 'Fully functional AI system'],
        },
        {
          num: '03',
          title: 'Optimization & growth',
          desc: 'After deployment, we monitor performance and fine-tune processes. We help you further expand and streamline automation.',
          duration: 'Ongoing',
          deliverables: ['Monthly reports', 'Technical support', 'Feature expansion'],
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      heading: 'Frequently asked questions',
      bottom: 'Have more questions?',
      cta: 'Ask at consultation',
      items: [
        {
          q: 'How long does AI automation implementation take?',
          a: 'The time depends on the project scope and integrations we need to set up. On average, complete deployment takes 4 to 8 weeks, from initial analysis to live production launch.',
        },
        {
          q: 'Do I need technical knowledge?',
          a: 'No, we handle the technical side. Our AI solutions connect to your existing systems (e.g., CRM, e-shop, phone system, or internal database) through integrations.',
        },
        {
          q: 'Is it safe? What happens to our data?',
          a: 'We use verified and certified services that meet European data protection standards and are GDPR compliant. Data remains in a secure environment and is used only for the purpose of your solution’s operation.',
        },
        {
          q: 'How does cooperation and implementation work?',
          a: 'We start with an analysis of your processes, then prepare a solution proposal and price quote. After approval, we set up the automation, test it, and then continuously monitor performance and expansion opportunities.',
        },
        {
          q: 'How much does it cost and how is the price determined?',
          a: 'The price depends on the project scope and number of functions we automate. We always prepare an individual offer. Smaller projects start at several thousand CZK per month.',
        },
        {
          q: 'What if the solution doesn’t suit us?',
          a: 'We are ready to adjust the solution with you based on feedback. We emphasize concrete results, if some parts of the system work differently than expected, we’ll adjust them together.',
        },
        {
          q: 'What are the main benefits for the company?',
          a: 'Automation helps shorten response time, reduce costs of routine operations, improve customer experience, and free up your team’s capacity for more strategic work.',
        },
      ],
    },
    book: {
      eyebrow: 'Free consultation',
      heading: 'Book your <span class="hl">consultation today.</span>',
      body: 'Choose a suitable time directly in our calendar. The consultation is free and non-binding.',
      cta: 'Book appointment',
      illoLabel: 'All inputs → one output',
      out: 'OUT',
      streams: ['Voice', 'Email', 'Process', 'Docs'],
      checklist: [
        'No commitment',
        '30-minute consultation',
        'Specific recommendations for your business',
        'Fast implementation, results in weeks',
      ],
    },
    footer: {
      tagline: 'Czech AI automation agency — we help companies increase the efficiency of internal processes.',
      servicesTitle: 'Services',
      companyTitle: 'Company',
      legalTitle: 'Legal',
      contactTitle: 'Contact',
      services: ['Voice Assistants', 'Process Automation', 'Modern Website Development', 'AI APP Development'],
      company: ['References', 'Pricing', 'Blog', 'Contact'],
      legal: ['GDPR', 'Security'],
      legalNotice: 'ID: 05013500 · Prague, Czech Republic',
      rights: 'All rights reserved.',
    },
  },
};

// Language-neutral data
export const partners = [
  { name: 'OpenAI', src: '/logos/openai.png' },
  { name: 'Make.com', src: '/logos/make.png' },
  { name: 'n8n', src: '/logos/n8n.png' },
  { name: 'Google Gemini', src: '/logos/gemini.webp' },
  { name: 'Zapier', src: '/logos/zapier.png' },
  { name: 'Google Cloud', src: '/logos/google-cloud.png' },
];

export const contactInfo = {
  email: 'info@automatizace-ai.cz',
  phone: '+420 608 024 655',
  phoneHref: '+420608024655',
  socials: [
    { name: 'LinkedIn', href: '#' },
    { name: 'Facebook', href: '#' },
    { name: 'Instagram', href: '#' },
  ],
};
