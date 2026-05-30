const fs = require('fs');
const path = './src/constants/demo-invitations.ts';
let content = fs.readFileSync(path, 'utf8');

const newDemo = `
  "pastel-forest": {
    themeId: "pastel-forest",
    brideName: "Ece",
    groomName: "Can",
    brideParents: "Ayşe & Mehmet Yılmaz",
    groomParents: "Fatma & Ali Kaya",
    weddingDate: "2029-06-15T16:00:00Z",
    weddingVenue: "Aşıklar Ormanı",
    weddingAddress: "Belgrad Ormanı Kemerburgaz, İstanbul",
    googleMapsUrl: "https://goo.gl/maps/example",
    ceremonyTime: "16:00",
    dinnerTime: "18:00",
    partyTime: "20:00",
    programDetails: [
      {
        time: "16:00",
        title: "Karşılama",
        description: "Kokteyl ve canlı müzik eşliğinde...",
      },
      {
        time: "17:00",
        title: "Nikah",
        description: "En mutlu anımızda yanımızda olun.",
      },
      {
        time: "18:00",
        title: "Akşam Yemeği",
        description: "Doğa ile iç içe enfes bir ziyafet.",
      },
      {
        time: "20:00",
        title: "Eğlence",
        description: "Ormanın kalbinde sabaha kadar dans!",
      },
    ],
    faqs: [
      {
        question: "Dress Code var mı?",
        answer: "Pastel tonlarda rahat elbiseler ve doğaya uygun şık kıyafetler (tercihen ince topuksuz ayakkabılar) rica ediyoruz.",
      },
      {
        question: "Ulaşım nasıl olacak?",
        answer: "Belirli merkezi noktalardan servislerimiz kalkacaktır. Lütfen LCV aşamasında belirtin.",
      },
    ],
    menuItems: [
      {
        name: "Orman Meyveli Hoşgeldin Kokteyli",
        description: "Taze meyvelerle hazırlanmış ferahlatıcı karşılama içeceği.",
      },
      {
        name: "Izgara Antrikot & Trüflü Patates",
        description: "Ağır ateşte pişmiş dana antrikot, trüf mantarlı püre ve kuşkonmaz.",
      },
      {
        name: "Limonlu Cheesecake",
        description: "Orman meyveleri soslu, taze naneli hafif yaz tatlısı.",
      },
    ],
    ibans: [
      {
        owner: "Can Kaya",
        iban: "TR00 0000 0000 0000 0000 0000 00",
      },
    ],
    storyText: "Yeşillikler içinde başlayan yolculuğumuz...",
    storyTimeline: [
      {
        year: 2025,
        title: "İlk Karşılaşma",
        description: "Bir doğa yürüyüşünde yollarımız kesişti.",
      },
      {
        year: 2029,
        title: "Sonsuzluğa Evet",
        description: "Ormanın şahitliğinde bir ömre söz veriyoruz.",
      },
    ],
    storySubtitle: "Bir orman masalı...",
    rsvpDeadline: "2029-05-15",
    visibleSections: [
      "countdown",
      "program",
      "venue",
      "menu",
      "iban",
      "faq",
      "contact",
      "story",
    ],
    sectionOrder: [
      "countdown",
      "story",
      "venue",
      "program",
      "menu",
      "iban",
      "faq",
      "contact",
    ],
    rsvpHidden: false,
    rsvpMaxGuests: 2,
    rsvpShowEmail: true,
    rsvpShowPhone: true,
    rsvpShowAllergy: true,
    introEffect: "forest-envelope",
    musicTrackId: "romantic-piano",
    ogTitle: "Ece & Can Evleniyor",
    ogDescription: "15 Haziran 2029 · İstanbul",
    ogImageUrl: "/themes/pastel-forest/opening-frame.png",
    photos: [],
  },`;

content = content.replace(/};\s*$/, newDemo + '\n};\n');
fs.writeFileSync(path, content, 'utf8');
console.log('Added pastel-forest demo');
