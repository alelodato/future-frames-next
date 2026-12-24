// Fonte unica dei servizi: usata dalla home (Intro) e dalla pagina /servizi.
// Gli id dei settori di Videomaking ed "ecommerce" coincidono con le vecchie
// ancore di /servizi, così i link esistenti (es. /servizi#spot) continuano a funzionare.

export const services = [
  {
    id: "videomaking",
    index: "01",
    icon: "fa-solid fa-video",
    label: "Videomaking",
    subtitle: "Video che raccontano, emozionano e restano nel tempo.",
    intro:
      "Dal concept alla consegna finale, realizziamo video professionali per aziende, brand ed eventi in un unico flusso.",
    card: "Spot, eventi, hospitality, podcast, videolezioni e montaggio per cinema e TV.",
    media: { type: "image", src: "/images/videomaking.webp", alt: "Videocamera su treppiede durante un evento" },
    sectors: [
      {
        id: "spot",
        name: "Spot pubblicitari",
        text: "Video pubblicitari dal concept alla realizzazione, con approccio cinematografico (scrittura, troupe, regia e organizzazione tecnica).",
        media: { type: "image", src: "/images/spot.webp", alt: "Spot pubblicitari" },
      },
      {
        id: "eventi",
        name: "Eventi",
        text: "Video per eventi aziendali, team building, meeting, convegni: materiali utili per comunicazione e marketing, pronti per essere pubblicati o conservati nell'archivio aziendale.",
        media: { type: "image", src: "/images/eventi.webp", alt: "Video per eventi" },
      },
      {
        id: "hospitality",
        name: "Hospitality",
        text: "Video per hotel, resort e strutture ricettive: ambienti, camere, servizi ed esperienza degli ospiti raccontati per promuovere la struttura.",
        media: { type: "image", src: "/images/hospitality-sala.webp", alt: "Sala ristorante di un hotel" },
      },
      {
        id: "videolezioni",
        name: "Videolezioni",
        text: "Video formativi e registrazione di workshop per aziende che devono formare team e dipendenti: contenuti chiari, organizzati e riutilizzabili nel tempo.",
        media: { type: "image", src: "/images/videolezioni.webp", alt: "Videolezioni aziendali" },
      },
      {
        id: "food",
        name: "Food & Beverage",
        text: "Video per ristoranti e brand food: dal racconto del nuovo menù ai contenuti social, per valorizzare piatti e identità del locale.",
        media: { type: "video", src: "/videos/food.mp4", alt: "Video food" },
      },
      {
        id: "podcast",
        name: "Podcast",
        text: "Produzione completa di podcast video: dall'idea al set fino al montaggio, ottimizzati per la pubblicazione su più piattaforme.",
        media: { type: "image", src: "/images/podcast.webp", alt: "Podcast video" },
      },
      {
        id: "healthcare",
        name: "Healthcare & Pharma",
        text: "Contenuti video per studi medici, cliniche e aziende del settore sanitario e farmaceutico: una comunicazione professionale e rassicurante, che spiega servizi e temi complessi con chiarezza.",
        media: { type: "image", src: "/images/settore-sanitario.webp", alt: "Video Healthcare & Pharma" },
      },
      {
        id: "moda",
        name: "Moda, Beauty & Wellness",
        text: "Contenuti video per moda, beauty e benessere, con lo scopo di valorizzare marchi di abbigliamento, centri estetici e spa, raccontati con un'immagine curata e in linea con il brand.",
        media: { type: "video", src: "/videos/moda.mp4", alt: "Video Moda, Beauty & Wellness" },
      },
      {
        id: "cinema",
        name: "Montaggio per Cinema & TV",
        text: "Montaggio e post-produzione narrativa per documentari, cortometraggi e produzioni destinate alla distribuzione.",
        media: { type: "image", src: "/images/montaggio.webp", alt: "Montaggio per Cinema & TV" },
      },
    ],
  },
  {
    id: "fotografia",
    index: "02",
    icon: "fa-solid fa-camera",
    label: "Fotografia",
    subtitle: "Immagini pulite, precise e coerenti con la tua identità.",
    intro:
      "Fotografia professionale per brand, prodotti e ritratti. Dalla preparazione del set alla post-produzione, curiamo ogni dettaglio per immagini che comunicano valore e restano nel tempo.",
    card: "E-commerce e still life, eventi, food, ritratti corporate, Moda, Beauty & Wellness.",
    media: { type: "image", src: "/images/e-commerce.webp", alt: "Fotografia di prodotto" },
    sectors: [
      {
        id: "ecommerce",
        name: "E-commerce & Still Life",
        text: "Foto prodotte in studio e con fondali, set controllati e soluzioni adatte a cataloghi ed e-commerce.",
        media: { type: "image", src: "/images/borsa.webp", alt: "Fotografia e-commerce e still life" },
      },
      {
        id: "foto-eventi",
        name: "Eventi",
        text: "Reportage fotografico di eventi aziendali e privati: immagini utili per comunicazione e archivio.",
        media: { type: "image", src: "/images/foto-eventi.webp", alt: "Reportage fotografico di un convegno" },
      },
      {
        id: "foto-hospitality",
        name: "Hospitality",
        text: "Fotografia per hotel, resort e strutture ricettive: camere, spazi comuni e servizi valorizzati per siti, portali di prenotazione e materiali promozionali.",
        media: { type: "image", src: "/images/hospitality-camera.webp", alt: "Camera d'albergo con vista mare" },
      },
      {
        id: "foto-food",
        name: "Food & Beverage",
        text: "Fotografia food per ristoranti e brand: piatti e prodotti destinati a piattaforme social, menu e campagne.",
        media: { type: "image", src: "/images/foto-food.webp", alt: "Fotografia food: spaghetti con tartare e vino rosso" },
      },
      {
        id: "foto-healthcare",
        name: "Healthcare & Pharma",
        text: "Fotografia per studi e aziende medicali: ambienti, team e servizi presentati con chiarezza.",
        media: { type: "image", src: "/images/aziende.webp", alt: "Fotografia Healthcare & Pharma" },
      },
      {
        id: "ritratto",
        name: "Ritratto & Corporate",
        text: "Ritratti professionali e immagini aziendali per team, profili e materiali istituzionali.",
        media: { type: "image", src: "/images/ritratto-corporate.webp", alt: "Ritratto corporate" },
      },
      {
        id: "foto-moda",
        name: "Moda, Beauty & Wellness",
        text: "Servizi fotografici per moda, centri estetici e spa: immagine coerente di prodotti, trattamenti e ambienti.",
        media: { type: "image", src: "/images/centri-estetici.webp", alt: "Fotografia Moda, Beauty & Wellness" },
      },
    ],
  },
  {
    id: "drone",
    index: "03",
    icon: "fa-solid fa-helicopter",
    label: "Drone",
    subtitle: "Riprese aeree professionali, con pilota certificato, autorizzazioni e licenze.",
    intro:
      "Aggiungiamo un'ulteriore prospettiva ai tuoi progetti con riprese aeree in alta qualità. Operiamo con pilota certificato, regolare registrazione ENAC e assicurazione RC, nel pieno rispetto delle normative vigenti.",
    card: "Riprese aeree con pilota certificato, registrazione ENAC e assicurazione RC.",
    media: { type: "image", src: "/images/candela.webp", alt: "Riprese aeree con drone" },
    listTitle: "Ci occupiamo di",
    list: [
      { name: "Architettura e immobiliare", text: "riprese aeree di edifici, ville, strutture ricettive e progetti architettonici." },
      { name: "Eventi", text: "panoramiche e riprese dall'alto per eventi aziendali e location." },
      { name: "Spot e video aziendali", text: "inquadrature aeree per dare respiro e impatto cinematografico." },
      { name: "Turismo e territorio", text: "valorizzazione di luoghi, hotel e resort, strutture e paesaggi." },
      { name: "Cantieri e industria", text: "documentazione dall'alto di cantieri, impianti e avanzamento lavori." },
      { name: "Altri progetti", text: "ogni progetto che richiede una ripresa aerea o che vuole arricchire il girato con inquadrature dall'alto." },
    ],
    highlight: {
      title: "Affidati a chi lavora in regola.",
      items: ["Pilota con patentino", "Registrazione ENAC e licenze", "Assicurazione RC"],
    },
  },
  {
    id: "siti-web",
    index: "04",
    icon: "fa-solid fa-laptop-code",
    label: "Siti web e campagne",
    subtitle: "La tua presenza online, dalla costruzione alla crescita.",
    intro:
      "Non solo contenuti: costruiamo e facciamo crescere la tua presenza digitale. Realizziamo siti web su misura e gestiamo campagne pubblicitarie mirate, per trasformare le tue immagini e i tuoi video in risultati concreti.",
    card: "Siti web su misura, campagne Meta Ads e Google Ads.",
    media: { type: "image", src: "/images/siti-web.webp", alt: "Siti web realizzati da Future Frames su computer e smartphone", overlay: false },
    // Versione orizzontale per la card della home e per la pagina Servizi su mobile
    mediaWide: { type: "image", src: "/images/siti-web-wide.webp", alt: "Siti web realizzati da Future Frames su computer e smartphone", overlay: false },
    mediaDesk: { type: "image", src: "/images/siti-web-desktop.webp", alt: "Siti web realizzati da Future Frames su computer e smartphone", overlay: false },
    listTitle: "Cosa include",
    list: [
      { name: "Siti web professionali", text: "progettati su misura per le tue esigenze." },
      { name: "Campagne Meta Ads", text: "Facebook e Instagram." },
      { name: "Campagne Google Ads", text: null },
      { name: "Lancio dei contenuti", text: "ottimizzazione e lancio dei contenuti foto e video prodotti." },
    ],
  },
];
