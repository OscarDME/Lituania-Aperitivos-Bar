// lib/copy.js
// Única fuente de copy de la landing. Cero texto debe vivir en componentes.
export const copy = {
  metadata: {
    title: "+500 Baro Užkandžių Receptų",
    description:
      "Traškūs, greiti ir lengvi užkandžiai namuose. Daugiau nei 500 receptų + 3 išskirtiniai priedai. Momentinė prieiga.",
  },

  promoBar: {
    text: "Ši akcija baigiasi šiandien:",
    icon: "Flame",
  },

  hero: {
    eyebrow: "Specialus leidimas · Momentinė prieiga",
    titleEmoji: "🍻",
    headline: "Daugiau nei 500 Baro Užkandžių Receptų!",
    subheadline: "Tobulam poilsiui ir malonumui ištisus metus",
    paragraphPrefix: "Užteks valgyti tuos pačius",
    paragraphHighlight:
      "nuobodžius ir beskonius užkandžius. Pakeisk tai jau šiandien su mūsų knyga!",
    imageAlt: "Daugiau nei 500 receptų el. knygos viršelis",
    badge: "Prieiga visam gyvenimui",
    regularPriceLabel: "Vietoje",
    regularPrice: "97.00 €",
    offerPrefix: "tik už",
    offerPrice: "8.90 €",
    cta: "NORIU RECEPTŲ!",
    stats: [
      { value: "500+", label: "Išskirtinių receptų" },
      { value: "3", label: "Dovanoti priedai" },
      { value: "100%", label: "Skaitmeninė prieiga" },
    ],
  },

  benefits: {
    eyebrow: "Kodėl ją įsimylėsi",
    headline: "Kas daro šią knygą unikalią",
    items: [
      { title: "Daugiau nei 500 klasikinių ir modernių baro užkandžių", icon: "BookOpen" },
      { title: "Didžiulė receptų įvairovė kiekvienam skoniui", icon: "Sparkles" },
      { title: "Greiti, traškūs ir nereikalaujantys daug pastangų patiekalai", icon: "Zap" },
      { title: "Idealūs pasirinkimai svečiams, vakarėliams ir atsipalaidavimui", icon: "Users" },
      { title: "Sveikesnės alternatyvos be aliejaus „Airfryer“ gruzdintuvei", icon: "Wind" },
      { title: "Paprasti ir kasdieniai ingredientai", icon: "Carrot" },
      { title: "Patogi skaitmeninė prieiga arba galimybė atsispausdinti", icon: "Printer" },
    ],
  },

  carouselSection: {
    eyebrow: "Žvilgtelėk į vidų",
    headline: "Traškūs, greiti ir švarūs užkandžiai – tiesiai tavo namuose.",
    paragraph1:
      "Ši skaitmeninė knyga kartą ir visiems laikams išsprendžia nuobodžių, brangių ir sunkiai paruošiamų užkandžių problemą.",
    paragraph2:
      "Su daugiau nei 500 receptų išmoksi paruošti neatsispiriamą baro klasiką, traškius derinius ir tobulus padažus. Taip pat įtrauktos versijos be aliejaus karšto oro gruzdintuvei („Airfryer“) – tiems, kurie mėgsta tradicinį skonį, bet renkasi lengvesnį maistą.",
    closingLines: [
      "Viskas gaminama lengvai, praktiškai ir be nereikalingos netvarkos virtuvėje.",
      "Jei jau šį vakarą norisi ko nors traškaus, tai tavo išsigelbėjimas."
    ],
    images: [
      { src: "/carousel/slide-1.webp", alt: "Užkandžių knygos vaizdas — 1 skaidrė" },
      { src: "/carousel/slide-2.webp", alt: "Užkandžių knygos vaizdas — 2 skaidrė" },
    ],
    chips: [
      { icon: "CheckCircle2", label: "Užkandžiai BE NETVARKOS" },
      { icon: "Clock", label: "Skanėstai per MINUTES" },
      { icon: "BookOpen", label: "Daugiau nei 500 RECEPTŲ" },
    ],
    cta: "NORIU RECEPTŲ!",
    a11y: {
      prev: "Ankstesnis",
      next: "Kitas",
      goToSlide: "Eiti į skaidrę",
    },
  },

  features: {
    eyebrow: "Pabaiga beskoniams, brangiems ir riebiems užkandžiams",
    headline: "Traškūs, greiti ir lengvai paruošiami",
    badge: "Pažiūrėk, ką gausi skaitmeninėje knygoje (PDF):",
    ingredientsLabel: "Ingred.",
    timeLabel: "Laikas:",
    items: [
      {
        title: "Traškūs mėsos kukuliai",
        description:
          "Traškūs išorėje, sultingi viduje. Neatsispiriama klasika, kurios visi norės pakartoti.",
        image: "/recipes/bolitas-carne.webp",
        ingredients: 3,
        time: "10 min",
      },
      {
        title: "Baro stiliaus krevetės",
        description:
          "Sultingos, puikiai pagardintos ir greitai paruošiamos. Užkandis, stebinantis paprastumu ir skoniu.",
        image: "/recipes/camarones-bar.webp",
        ingredients: 2,
        time: "8 min",
      },
      {
        title: "Dešrelės „Airfryer“ gruzdintuvėje",
        description:
          "Traškios išorėje, sultingos viduje ir paruoštos per kelias minutes. Tobulas kąsnelis dalinimuisi.",
        image: "/recipes/chorizo-airfryer.webp",
        ingredients: 3,
        time: "7 min",
      },
      {
        title: "Didžiulė baro užkandžių lenta",
        description:
          "Įvairovė, traškumas ir tikro baro skonis vienoje lėkštėje. Iškart sužavės kiekvieną svečią.",
        image: "/recipes/tabla-bar.webp",
        ingredients: 7,
        time: "18 min",
      },
      {
        title: "Bulvytės su čederiu ir šonine",
        description:
          "Traškios, kreminės ir tiesiog beprotiškai skanios. Klasika, kuriai niekas negali atsispirti.",
        image: "/recipes/papas-cheddar.webp",
        ingredients: 3,
        time: "8 min",
      },
      {
        title: "Aromatinga česnakinė duonelė",
        description:
          "Minkšta viduje, traški išorėje ir pilna skonio. Užkandis, kuris pirmas dingsta nuo stalo.",
        image: "/recipes/pan-ajo.webp",
        ingredients: 3,
        time: "6 min",
      },
      {
        title: "Aštrios bulvytės (Papas Bravas)",
        description:
          "Traškios, gerai pagardintos ir keliančios priklausomybę. Iš tų, kurias valgai nejučiomis, kol nebelieka.",
        image: "/recipes/papas-bravas.webp",
        ingredients: 3,
        time: "10 min",
      },
      {
        title: "Traškūs vištienos gabalėliai",
        description:
          "Traškūs, aromatingi ir sultingi, visiškai be riebalų. Užkandis, kuris patiks visai kompanijai.",
        image: "/recipes/pollo-frito.webp",
        ingredients: 2,
        time: "5 min",
      },
      {
        title: "Įvairių užkandžių rinkinys",
        description:
          "Greita, sotu ir tobula bet kokio pokalbio pradžiai. Ideali kompanija prie šalto alaus.",
        image: "/recipes/aperitivos-variados.webp",
        ingredients: 5,
        time: "12 min",
      },
      {
        title: "Traškios sūrio lazdelės",
        description:
          "Traškios išorėje, besilydančios viduje. Paprastas, greitas užkandis, kurio tiesiog neįmanoma suvalgyti tik vieno.",
        image: "/recipes/queso-bar.webp",
        ingredients: 2,
        time: "6 min",
      },
    ],
    moreBlock: {
      title: "IR DAR DAUG DAUGIAU...",
      text: "Tai daugiau nei 500 receptų, idealiai tinkančių visiems, kurie dievina baro skanėstus, bet ieško patogumo kasdienybėje.",
    },
    cta: "NORIU RECEPTŲ!",
  },

  bonuses: {
    eyebrowMain: "Priedai, kuriuos gausi,",
    eyebrowSuffix: "jei užsisakysi šiandien:",
    freeLabel: "ŠIANDIEN NEMOKAMAI",
    items: [
      {
        badge: "1 Priedas",
        title: "Išsamus baro padažų ir prieskonių sąrašas",
        subtext: "Slapti ingredientai, deriniai ir pagrindiniai prieskoniai",
        image: "/bonuses/bonus-1-salsas.webp",
        imageAlt: "1 Priedas — Padažų ir prieskonių sąrašas",
        price: "9.00 €",
      },
      {
        badge: "2 Priedas",
        title: "Savaitinis užkandžių meniu „Airfryer“ gruzdintuvei",
        subtext: "Užkandžiai, suskirstyti pagal savaitės dienas",
        image: "/bonuses/bonus-2-menu-airfryer.webp",
        imageAlt: "2 Priedas — Savaitinis meniu",
        price: "5.90 €",
      },
      {
        badge: "3 Priedas",
        title: "Greitų garnyrų vadovas",
        subtext: "Apvoliojimai, užtepėlės ir salotos draugų kompanijai",
        image: "/bonuses/bonus-3-acompanamientos.webp",
        imageAlt: "3 Priedas — Greiti garnyrai",
        price: "7.90 €",
      },
    ],
  },

  finalCta: {
    eyebrow: "Tavo pasiūlymas",
    headline: "Momentinė prieiga — moki vieną kartą, naudoji visą gyvenimą",
    subheadline: "Viskas, ko tau reikia, surinkta vienoje vietoje.",
    plans: [
      {
        kind: "super",
        ribbon: "Super Pasiūlymas",
        popularLabel: "🔥 POPULIARIAUSIAS",
        title: "Daugiau nei 500 Baro Užkandžių Receptų",
        bullets: [
          "Daugiau nei 500 baro užkandžių receptų",
          "Receptai specialiai karšto oro gruzdintuvei („Airfryer“)",
          "Versijos su aliejumi ir be jo",
          "Prieiga visam gyvenimui PDF formatu",
          "Momentinis pristatymas el. paštu"
        ],
        bonusBullets: [
          "Išsamus baro padažų ir prieskonių sąrašas",
          "Savaitinis užkandžių meniu „Airfryer“ gruzdintuvei",
          "Gudrūs ir biudžetiniai produktų pakaitalai",
        ],
        regularPrice: "97.00 €",
        discountTag: "-90%",
        offerPrice: "8.90 €",
        priceFootnote: "Vienkartinis mokėjimas",
        cta: "PIRKTI DABAR",
        analyticsId: "aperitivos_bar_super",
        analyticsName: "Super Pasiūlymas - +500 Receptų + Priedai",
        priceValue: 8.9,
      },
    ],
    trust: {
      secure: "Saugus mokėjimas",
      guarantee: "30 dienų garantija",
    },
  },

  testimonials: {
    eyebrow: "Bendruomenė",
    headline: "Mūsų klientų atsiliepimai",
    actions: ["Patinka", "Komentuoti", "Dalintis"],
    items: [
      {
        name: "Marija Kazlauskienė",
        time: "Prieš 2 val.",
        content:
          "Labai geri receptai! Padariau traškius mėsos kukulius ir gavosi tobuli 🔥",
        likes: 23,
        avatar: "/testimonials/maria.webp",
      },
      {
        name: "Tomas Petrauskas",
        time: "Prieš 5 val.",
        content:
          "Oho, kokie neįtikėtini receptai! Vakar išbandžiau krevetes ir mano žmona liko sužavėta.",
        likes: 34,
        avatar: "/testimonials/juan.webp",
      },
      {
        name: "Lina Stankevičiūtė",
        time: "Prieš 1 d.",
        content:
          "Žmonės, niekada nemaniau, kad galima pagaminti tiek skirtingų užkandžių. Jau išbandžiau 3 receptus ir visi buvo unikalūs! ❤️",
        likes: 45,
        avatar: "/testimonials/ana.webp",
      },
      {
        name: "Mantas Žukauskas",
        time: "Prieš 1 d.",
        content:
          "Buvo verta kiekvieno cento. Jau daugiau nei metus nesikartoja joks užkandis. Mano šeima sužavėta.",
        likes: 28,
        avatar: "/testimonials/carlos.webp",
      },
      {
        name: "Rūta Navickaitė",
        time: "Prieš 2 d.",
        content:
          "Nusipirkau vakar ir iškart pagaminau kelis baro receptus... gavosi beprotiškai skanu. Nuoširdžiai rekomenduoju!",
        likes: 52,
        avatar: "/testimonials/lucia.webp",
      },
    ],
    cta: "NORIU RECEPTŲ!",
  },

  story: {
    eyebrow: "APIE AUTORIŲ",
    headline: "ŠEFAS JONAS URBONAS",
    image: "/chef-juan-carlos.webp",
    imageAlt: "Šefas Jonas Urbonas",
    paragraphs: [
      { text: "Sveiki, aš esu šefas Jonas Urbonas!", style: "bold" },
      {
        text: "Visada tikėjau, kad geras užkandis yra kiekvieno stalo siela. Jis neturi būti sudėtingas, svarbiausia – kad būtų skanus.",
        style: "default",
      },
      {
        text: "Po daugelio metų, praleistų vadovaujant profesionalioms virtuvėms, ir matydamas, kaip žmonės dievina skanų maistą prie šalto alaus, supratau vieną dalyką: daugelis namuose vargsta su pirktiniais traškučiais ar nuobodžiomis keptomis bulvytėmis, nes tiesiog pritrūksta idėjų.",
        style: "default",
      },
      {
        text: "Taip ir gimė šio vadovo idėja: surinkti daugiau nei 500 skirtingų baro užkandžių paruošimo būdų — praktiškų, velniškai skanių ir su produktais, kurie neištuštins tavo piniginės.",
        style: "highlight",
      },
      {
        text: "Viską paruošiau su didžiule meile, norėdamas tau parodyti, kad visiškai įmanoma turėti tikrą baro skonį savo namuose. Kiekvieną mielą dieną.",
        style: "default",
      },
      { text: "Na, tai ką, gaminsime kartu?", style: "bold-accent" },
    ],
    cta: "NORIU RECEPTŲ!",
  },

  faq: {
    eyebrow: "DUK",
    headline: "DAŽNIAUSIAI UŽDUODAMI KLAUSIMAI",
    items: [
      {
        q: "Kaip gausiu medžiagą?",
        a: "Prieiga prie el. knygos ir priedų bus išsiųsta į tavo el. paštą iškart po mokėjimo patvirtinimo.",
      },
      {
        q: "Ar knygą galima atsispausdinti?",
        a: "Taip! Failas yra aukštos kokybės PDF formato, idealiai tinkantis tiek skaitymui telefone, planšetėje ar kompiuteryje, tiek atspausdinimui.",
      },
      {
        q: "Ar yra receptų visiškiems naujokams?",
        a: "Taip, visi receptai paaiškinti žingsnis po žingsnio, paprastai ir aiškiai. Jie puikiai tinka net tiems, kurie niekada nėra gaminę.",
      },
      {
        q: "Ar yra receptų be aliejaus?",
        a: "Žinoma! Daugelis receptų yra pritaikyti karšto oro gruzdintuvei („Airfryer“) arba orkaitei, išlaikant puikų skonį be nereikalingų riebalų.",
      },
      {
        q: "Ar receptai lengvi ir praktiški?",
        a: "Visiškai! Pagrindinis dėmesys skiriamas praktiškumui, kad nereikėtų valandų valandas sukiotis virtuvėje.",
      },
      {
        q: "Jei nemoku gerai gaminti... ar ši knyga man tiks?",
        a: "Be jokios abejonės. Instrukcijos aiškios, o ingredientus rasi bet kurioje artimiausioje parduotuvėje.",
      },
      {
        q: "Ar galiu ją skaityti telefone?",
        a: "Taip, formatas visiškai suderinamas su bet kokiu išmaniuoju telefonu.",
      },
      {
        q: "O kas, jei man nepatiks? Ar yra garantija?",
        a: "Siūlome besąlyginę 30 dienų garantiją. Jei nepatiks, tiesiog parašyk mums el. laišką ir mes grąžinsime pinigus.",
      },
    ],
  },

  closing: {
    eyebrow: "Paskutinis šansas",
    headline: "Perkelk baro skonį į savo namus dar šiandien",
    paragraph:
      "Prieiga suteikiama iškart, mokėjimas vienkartinis, o tave saugo 30 dienų garantija. Nėra jokios rizikos: tik traškūs, praktiški ir nepamirštami užkandžiai.",
    cta: "NORIU RECEPTŲ!",
  },

  footer: {
    brand: "Daugiau nei 500 Baro Užkandžių Receptų",
    tagline: "Baro skonis — tiesiai tavo virtuvėje.",
    rightsPrefix: "Visos teisės saugomos ©",
    disclaimer:
      "Ši svetainė nėra „Facebook“ ar „Facebook Inc.“ svetainės dalis. Be to, šios svetainės „Facebook“ jokiu būdu nepatvirtina. FACEBOOK yra registruotasis FACEBOOK, Inc. prekės ženklas.",
  },
};