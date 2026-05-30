/**
 * All Turkish UI copy lives here.
 * Components never define their own text literals — everything flows from COPY.
 */

export const COPY = {
  brand: {
    name: "e-düğün davetiyem",
    tagline: "Dijital Davetiye Stüdyosu",
  },

  nav: {
    designs: "Tasarımlar",
    howItWorks: "Nasıl Çalışır",
    pricing: "Fiyatlar",
    reviews: "Yorumlar",
    login: "Giriş Yap",
    cta: "Ücretsiz Dene",
    mobileMenu: "Menü",
  },

  home: {
    hero: {
      badge: "DİJİTAL DAVETİYE STÜDYOSU",
      title: "Büyük bir günü davet etmek de o kadar özel olmalı.",
      subtitle:
        "Beğendiğiniz tasarımı seçin, bilgilerinizi adım adım ekleyin. Müzik başlar, davetiyeniz misafirlerinize sizin gözünüzden görünür.",
      ctaPrimary: "Ücretsiz Dene",
      ctaSecondary: "Tasarımlara Bak",
      ctaNote: "* Ödeme gerektirmez",
    },
    features: [
      {
        title: "Müzik seçimi",
        description:
          "Doğru müzik, davete karakterini kazandırır. Sakinden neşeliye uzanan lisanslı koleksiyondan hikayenize uyanı kendiniz seçersiniz.",
      },
      {
        title: "Tasarım koleksiyonu",
        description:
          "Modernden romantiğe, gösterişliden minimale uzanan bir koleksiyon. Size uyanı seçer, hikayenize göre şekillendirirsiniz.",
      },
      {
        title: "Size özel mühür",
        description:
          "Baş harflerinizi taşıyan özel bir mühürle davetiniz sizin imzanızı kazanır. İlk izlenim bu ince dokunuşla başlar.",
      },
      {
        title: "Farklı giriş seremonileri",
        description:
          "Amacımız dijital davetiyelere elle tutulmuş bir his kazandırmak. Kurdelesi çözülen bir zarf, açılan bir mektup. Seçeceğiniz giriş seremonisi misafirinize ekranın ötesinde bir dokunuş bırakır.",
      },
    ],
    socialProof: {
      title: "Onlar ne dedi?",
      seeAll: "Tüm yorumları gör →",
    },
    finalCta: {
      title: "Unutulmaz bir davetiye için hazır mısın?",
      subtitle: "Özel gününüz için fark yaratan bir davetiye oluşturun.",
      button: "Böyle bir davetiye istiyorum",
    },
    pricing: {
      title: "Fiyatlar",
      subtitle: "Seçim yapmadan önce tüm paketleri ödeme gerektirmeden deneyimleyin.",
    },
  },

  pricing: {
    page: {
      eyebrow: "Şeffaf Paketler",
      title: "İhtiyacınıza uyan paketi seçin.",
      subtitle:
        "Önce paketinizi belirleyin, sonra size özel akışta isimlerinizi, iletişim bilgilerinizi ve başlamak istediğiniz temayı paylaşın.",
      reassurance:
        "Tüm paketleri inceleyebilir, hangi temaların dahil olduğunu görebilir ve sipariş akışına tek adımda geçebilirsiniz.",
    },
    tabs: {
      individual: "Bireysel",
      business: "Kurumsal",
    },
    plans: [
      {
        id: "save-the-date",
        name: "Save the Date",
        price: "450₺",
        description: "Sen davetiyeni hazırlarken misafirlerine tarihini bildir.",
        note: "Save the Date tasarımlarında bilgi kısımları ve fotoğraf bulunmaz. Bu tasarımlar yalnızca tarih duyurusu içindir.",
        cta: "Paketini Seç",
        badge: null,
        footnote: "Tek seferlik · Ömür boyu erişim",
      },
      {
        id: "premium",
        name: "Premium",
        price: "699₺",
        description: "Bilgilerinizi adım adım panelden ekleyin, davetiyeniz hazır.",
        note: null,
        cta: "Paketini Seç",
        badge: "Çiftlerin favorisi",
        footnote: "Tek seferlik · Ömür boyu erişim",
      },
      {
        id: "exclusive",
        name: "Exclusive",
        price: "999₺",
        description: "Premium'un tüm özellikleri + her davetiyede özel içerikler.",
        note: null,
        cta: "Paketini Seç",
        badge: null,
        footnote: "Tek seferlik · Ömür boyu erişim",
      },
    ],
    businessPlans: [
      {
        id: "photographer",
        name: "Fotoğrafçılar",
        price: "Özel Fiyat",
        description: "Müşterilerinize özel portfolyo temaları ve yüksek çözünürlüklü dijital galeri teslimat alanları.",
        note: null,
        cta: "İletişime Geç",
        badge: null,
        footnote: "Aylık / Yıllık Seçenekler",
      },
      {
        id: "organizer",
        name: "Organizatörler",
        price: "Özel Fiyat",
        description: "Sınırsız çift yönetimi, ortak ajans paneli ve markanıza özel (White-label) davetiye giydirmeleri.",
        note: null,
        cta: "İletişime Geç",
        badge: "Ajansların Favorisi",
        footnote: "Aylık / Yıllık Seçenekler",
      },
      {
        id: "venue",
        name: "Düğün Salonları",
        price: "Özel Fiyat",
        description: "Mekanınıza özel kalıcı şablonlar, toplu davetiye oluşturma altyapısı ve CRM entegrasyonu.",
        note: null,
        cta: "İletişime Geç",
        badge: null,
        footnote: "Aylık / Yıllık Seçenekler",
      },
    ],
    contactUs: {
      title: "Aradığınız planı bulamadınız mı?",
      description: "İhtiyaçlarınıza özel çözümler, entegrasyonlar ve toplu alımlar için bizimle iletişime geçin.",
      email: "apporia.labs@gmail.com",
      cta: "Bize Ulaşın",
    },
    compareTitle: "Tüm özellikleri karşılaştır",
  },

  checkout: {
    stepOne: {
      title: "Çift bilgileriyle başlayalım",
      subtitle:
        "Davetiyede görünecek ilk isimleri şimdi paylaşın. Kalan tüm detayları sipariş sonrası panelden düzenleyebilirsiniz.",
      brideLabel: "Gelin",
      groomLabel: "Damat",
      bridePlaceholder: "Gelin adı *",
      groomPlaceholder: "Damat adı *",
      cta: "Devam Et",
    },
    stepTwo: {
      title: "Siparişini tamamla",
      subtitle:
        "Paket özetini, dahil olan temaları ve iletişim bilgilerini tek ekranda tamamlayın.",
      includedThemes: "Pakete dahil koleksiyon",
      themeHint:
        "Siparişiniz açıldığında düzenlemeye bu temayla başlayacağız. Daha sonra panelden değiştirebilirsiniz.",
      contactTitle: "İletişim bilgileri",
      firstName: "İsim *",
      lastName: "Soyisim *",
      email: "E-posta *",
      emailConfirm: "E-posta (tekrar) *",
      phone: "Telefon *",
      coupon: "Promosyon kodum var",
      payButton: "Ödemeye Geç",
      terms: "Kullanım Şartları'nı okudum ve kabul ediyorum",
      privacy: "Gizlilik Politikası'nı okudum ve kabul ediyorum",
      distance: "Mesafeli Satış Sözleşmesi'ni okudum ve kabul ediyorum",
      summaryTitle: "Sipariş özeti",
      noThemesTitle: "Bu pakete özel koleksiyon",
      noThemesBody:
        "Bu paketteki tasarımlar sipariş sonrası panelinizde açılır. İsterseniz akışa devam edip bilgilerinizi şimdi paylaşabilirsiniz.",
    },
    progress: {
      details: "İsimler",
      confirmation: "Onay",
    },
    success: {
      title: "Bilgilerin hazır.",
      subtitle:
        "Seçtiğin paket ve başlangıç temasıyla sipariş akışının sonraki adımına geçmeye hazırsın.",
      cta: "Tasarımları yeniden incele",
    },
    packageLabel: "Seçili Paket",
    packageFootnote:
      "Sipariş sonrası paneliniz açılır. Tema, müzik ve bilgi kısımlarını dilediğiniz gibi güncelleyebilirsiniz.",
    selectionBadge: "Başlangıç Teması",
    includedBadge: "Dahil",
    errors: {
      brideRequired: "Gelin adı gereklidir.",
      groomRequired: "Damat adı gereklidir.",
      firstNameRequired: "İsim gereklidir.",
      lastNameRequired: "Soyisim gereklidir.",
      emailRequired: "Geçerli bir e-posta girin.",
      emailMismatch: "E-posta adresleri eşleşmiyor.",
      phoneRequired: "Telefon numarası gereklidir.",
      agreementsRequired: "Devam etmek için zorunlu onayları tamamlayın.",
    },
  },

  auth: {
    layout: {
      browseThemes: "Tasarımları Gör",
      backHome: "Ana Sayfa",
      secureBadge: "Güvenli Erişim",
    },
    aside: {
      badge: "Çift Paneli",
      title: "Davetiyenizin tüm kontrolü tek bir panelde.",
      subtitle:
        "Tema seçimini tamamlayın, müziği değiştirin, RSVP yanıtlarını izleyin ve sipariş akışını tek yerden yönetin.",
      highlights: [
        {
          title: "Tema koleksiyonu",
          description: "Davetiye temasını değiştirin, yeni kombinasyonları deneyin.",
        },
        {
          title: "RSVP takibi",
          description: "Kim geliyor, kim gelemiyor tek bakışta görün.",
        },
        {
          title: "Müzik ve yayın",
          description: "Müziği, linki ve görünür bölümleri dilediğiniz an güncelleyin.",
        },
        {
          title: "Sipariş kontrolü",
          description: "Paket, başlangıç teması ve sonraki adımları kayıpsız sürdürün.",
        },
      ],
      invitationCard: {
        eyebrow: "Davetiye Durumu",
        title: "Yayına hazır akış",
        items: ["Tema seçimi tamamlandı", "Müzik aktif", "RSVP açık"],
      },
      checklistCard: {
        eyebrow: "Bugün",
        title: "Kontrol listesi",
        items: [
          "Mekan bilgisini gözden geçir",
          "Program bölümünü güncelle",
          "Misafir yanıtlarını kontrol et",
        ],
      },
    },
    tabs: {
      login: "Giriş Yap",
      signup: "Hesap Oluştur",
    },
    login: {
      eyebrow: "Davetiye Stüdyosu",
      title: "Panelinize yeniden hoş geldiniz.",
      subtitle:
        "Sipariş durumunu, davetiye ayarlarını ve misafir yanıtlarını güvenli şekilde yönetin.",
      email: "E-posta",
      emailPlaceholder: "ornek@mail.com",
      password: "Şifre",
      passwordPlaceholder: "En az 8 karakter",
      remember: "Beni hatırla",
      forgot: "Şifremi unuttum",
      cta: "Stüdyoya Gir",
      helper: "İlk kez buradaysanız",
      helperCta: "hesap oluşturun",
      readyNotice:
        "Auth servisi bağlandığında bu form sizi doğrudan çift panelinize yönlendirecek. Arayüz ve doğrulamalar hazır.",
    },
    signup: {
      eyebrow: "Yeni Hesap",
      title: "Ödeme öncesi panelinizi şimdi açın.",
      subtitle:
        "Adımlarınızı kaydedin, koleksiyonu deneyin ve davetiye hazırlığına hesabınız üzerinden devam edin.",
      firstName: "Ad",
      lastName: "Soyad",
      brideName: "Gelin Adı",
      groomName: "Damat Adı",
      email: "E-posta",
      placeholders: {
        firstName: "Adınız",
        lastName: "Soyadınız",
        brideName: "Davetiye üzerinde görünecek isim",
        groomName: "Davetiye üzerinde görünecek isim",
        email: "Size bağlantı göndereceğimiz adres",
      },
      cta: "Hesabı Aç",
      helper: "Zaten hesabınız varsa",
      helperCta: "giriş yapın",
    },
    recovery: {
      eyebrow: "Şifre Yardımı",
      title: "Yeni bir giriş bağlantısı gönderelim.",
      subtitle:
        "E-posta adresinizi paylaşın; şifre yenileme bağlantınızı güvenli şekilde tekrar ulaştıralım.",
      email: "E-posta",
      placeholder: "kayitli@mail.com",
      cta: "Bağlantı Gönder",
      helper: "Şifrenizi hatırladıysanız",
      helperCta: "giriş ekranına dönün",
    },
    success: {
      signupTitle: "Bağlantınız yola çıktı.",
      signupBody: (email: string) =>
        `${email} adresine hesabınızı etkinleştirip şifrenizi belirlemeniz için bir bağlantı gönderdik.`,
      recoveryTitle: "Sıfırlama bağlantısı gönderildi.",
      recoveryBody: (email: string) =>
        `${email} adresine güvenli bir şifre yenileme bağlantısı gönderdik. Gelen kutunuzu ve spam klasörünü kontrol edin.`,
      primaryCta: "Ana Sayfaya Dön",
      secondaryCta: "Giriş Ekranına Dön",
      resendLabel: "E-posta gelmediyse tekrar gönderelim",
      resendPlaceholder: "E-posta adresiniz",
      resendCta: "Tekrar Gönder",
      resendNotice: "Yeni bağlantı gönderimi için adresinizi tekrar onaylayın.",
      resendSuccess: "Bağlantı gönderimi için adresiniz yeniden doğrulandı.",
    },
    errors: {
      invalidEmail: "Geçerli bir e-posta adresi girin.",
      passwordMin: "Şifre en az 8 karakter olmalıdır.",
      firstNameRequired: "Ad alanı zorunludur.",
      lastNameRequired: "Soyad alanı zorunludur.",
      brideNameRequired: "Gelin adı zorunludur.",
      groomNameRequired: "Damat adı zorunludur.",
    },
  },

  reviews: {
    page: {
      eyebrow: "Çiftlerden Gelenler",
      title: "Deneyimleyen çiftler neyi sevdi?",
      subtitle:
        "Davetiye akışını gerçekten kullanan çiftlerin yorumlarını, en çok öne çıkan başlıkları ve memnuniyet dağılımını tek yerde topladık.",
      statsLabel: "genel memnuniyet",
      totalLabel: "doğrulanmış yorum",
      verifiedLabel: "doğrulanmış çift",
      themesLabel: "öne çıkan tema",
      breakdownTitle: "Puan dağılımı",
      breakdownSubtitle:
        "Çiftlerin en çok vurguladığı noktalar kullanım kolaylığı, estetik kalite ve paylaşım akışının sorunsuz olması.",
      reviewListTitle: "Son yorumlar",
      reviewListSubtitle:
        "Her yorum, ürün deneyimini iyileştirmek için kullandığımız gerçek geri bildirimlerden oluşur.",
      ctaPrimary: "Tasarımları İncele",
      ctaSecondary: "Giriş Yap",
      highlightTitle: "En çok övülen başlıklar",
      highlightItems: [
        "Tema çeşitliliği ve özgün görünüm",
        "WhatsApp üzerinden kolay paylaşım",
        "RSVP ve misafir takibinin pratik olması",
      ],
    },
    labels: {
      verified: "Doğrulandı",
      averageSuffix: "/ 5",
      reviewCountSuffix: "yorum",
    },
  },

  howItWorks: {
    page: {
      eyebrow: "Akış",
      title: "Davetiyeniz dört sakin adımda yayına hazırlanır.",
      subtitle:
        "Şablonu seçin, içerikleri düzenleyin, misafir gözüyle önizleyin ve linkinizi paylaşın. Tüm süreç tek panel üzerinden ilerler.",
      reassurance:
        "Amaç sadece güzel görünen bir davetiye değil; yönetmesi rahat, paylaşması hızlı ve takibi net bir ürün deneyimi sunmak.",
      railEyebrow: "Kontrol Paneli",
      railTitle: "Her şey tek yerde toparlanır.",
      railDescription:
        "Tema, müzik, görünür bölümler ve katılım takibi tek bir akışta birbirine bağlanır. Ne zaman istersen geri dönüp düzenleme yapabilirsin.",
      timelineEyebrow: "Adım Adım",
      timelineTitle: "Her ekran bir sonrakine net geçer.",
      capabilityEyebrow: "Yönetim Katmanı",
      capabilityTitle: "Sadece paylaşmak için değil, yönetmek için tasarlandı.",
      capabilitySubtitle:
        "Davetiye yayına alındıktan sonra da ürün yaşamaya devam eder. Panel bu yüzden satış sonrası değil, deneyimin merkezidir.",
      faqEyebrow: "Merak Edilenler",
      faqTitle: "Akış hakkında en çok sorulan başlıklar",
      faqSubtitle:
        "İlk kez dijital davetiye hazırlayan çiftlerin en sık sorduğu soruları tek yerde topladık.",
      ctaPrimary: "Tasarımları İncele",
      ctaSecondary: "Fiyatları Gör",
    },
    steps: [
      {
        number: "01",
        title: "Davetiyeni hazırla",
        description:
          "Beğendiğin şablonu seç. İsim, tarih, mekan ve tüm davet detaylarını kendi panelinden kolayca gir.",
        detail:
          "İlk adımda tasarım dili oturur. İsimler, tarih, adres, program ve görünmesini istediğin tüm alanlar düzenlenir.",
        chips: ["Tema seçimi", "Bilgi girişi", "Müzik"],
      },
      {
        number: "02",
        title: "Önizle ve onayla",
        description:
          "Davetiyeni misafir gözüyle önizle, istediğin kadar düzenle, memnun kalınca yayına al.",
        detail:
          "Yayınlamadan önce akışın tamamını gerçek kullanım hissiyle görürsün. İçine sinmeyen her alanı geri dönüp güncelleyebilirsin.",
        chips: ["Misafir görünümü", "Yayın öncesi kontrol", "Sınırsız düzenleme"],
      },
      {
        number: "03",
        title: "Paylaş",
        description:
          "Davetiyenin için özel bir link alırsın. WhatsApp, Instagram veya mesajlaşma uygulamalarıyla tek tıkla gönder.",
        detail:
          "Her davetiye kendine ait bir link ile gelir. Kopyala-yapıştır yükü olmadan, paylaşımı ürünün doğal parçası gibi çalışır.",
        chips: ["Tek link", "WhatsApp", "Instagram"],
      },
      {
        number: "04",
        title: "Katılımları takip et",
        description:
          "Misafirler davetiyenden yanıt verdikçe paneline anlık düşer. Kim geliyor, kim gelemiyor tek bakışta görürsün.",
        detail:
          "Yanıtlar manuel toplamak zorunda kalmadan panelde birikir. Böylece masa planı ve organizasyon tarafı daha sakin ilerler.",
        chips: ["RSVP", "Anlık takip", "Net özet"],
      },
    ],
    capabilities: [
      {
        title: "Tema değiştirilebilir",
        description:
          "Başlangıçta seçtiğin tasarımla ilerler, istersen panelden farklı bir tema kombinasyonuna geçebilirsin.",
        stat: "Esnek koleksiyon",
      },
      {
        title: "Yayın öncesi güvenli kontrol",
        description:
          "Misafirin ne göreceğini sen yayına almadan önce görürsün. Böylece son dakika sürprizleri azalır.",
        stat: "Önizleme katmanı",
      },
      {
        title: "Katılım yanıtları tek panelde",
        description:
          "Kim geliyor, kim gelemiyor, kaç kişi geliyor gibi detaylar farklı uygulamalara dağılmadan tek yerde toplanır.",
        stat: "Anlık RSVP",
      },
    ],
    faqs: [
      {
        title: "Yayına aldıktan sonra değişiklik yapabilir miyim?",
        description:
          "Evet. Panel üzerinden metin, mekan, program, görünür section'lar ve diğer içerikler üzerinde tekrar düzenleme yapabilirsin.",
      },
      {
        title: "Misafirler linke nasıl ulaşıyor?",
        description:
          "Her davetiye için sana özel bir paylaşım linki oluşur. Bu linki WhatsApp, SMS, Instagram bio veya istediğin başka bir kanalda kullanabilirsin.",
      },
      {
        title: "Katılım takibi otomatik mi çalışıyor?",
        description:
          "Evet. Misafirler davetiyedeki katılım formunu kullandıkça yanıtlar panelde görünür ve takibi daha okunur hale gelir.",
      },
      {
        title: "Hazırlık sürecinde teknik destek alabilir miyim?",
        description:
          "Akış sade olacak şekilde tasarlanır ama ihtiyaç halinde destek kanalıyla hızlıca yönlendirme alabileceğin bir yapı hedeflenir.",
      },
    ],
  },

  contact: {
    page: {
      eyebrow: "İletişim",
      title: "Adresimiz değil, hızlı dönüşümüz var.",
      subtitle:
        "Tema seçimi, sipariş akışı, panel kullanımı ya da teknik bir detay için bize yazın. Stüdyomuz tamamen dijital çalıştığı için en hızlı destek kanalı e-posta ve sosyal DM akışıdır.",
      reassurance:
        "Fiziksel bir ziyaret noktası yerine, yazılı ve takip edilebilir bir destek deneyimi kuruyoruz. Böylece sorular daha net toplanıyor, dönüşler daha tutarlı ilerliyor.",
      railEyebrow: "Destek Akışı",
      railTitle: "İlk mesaj için doğru başlangıç noktası.",
      railDescription:
        "Kısa bir konu başlığı ve net bir mesaj bıraktığınızda, ilgili akışa daha hızlı geçebiliyoruz. Davetiye, ödeme ve panel başlıklarını bu yüzden ayrı ayrı takip ediyoruz.",
      promiseTitle: "Bize en çok bu başlıklarda yazılıyor",
      promiseItems: [
        "Hangi paketin uygun olduğunu netleştirmek",
        "Tema seçimi ve görsel yön hakkında yönlendirme almak",
        "Sipariş sonrası panel ve RSVP akışı için destek istemek",
      ],
      ctaPrimary: "Tasarımları İncele",
      ctaSecondary: "Fiyatları Gör",
    },
    cards: {
      email: {
        label: "E-posta",
        value: "merhaba@marka.com",
        description:
          "Detaylı konu anlatımı, ekran görüntüsü ve uzun mesajlar için en rahat kanal.",
        href: "mailto:merhaba@marka.com",
      },
      social: {
        label: "Sosyal",
        description:
          "Kısa sorular ve ilk temas için DM akışı. Gerekirse sizi e-postaya yönlendiririz.",
        items: [
          {
            label: "Instagram",
            value: "@markastudyo",
            href: "https://instagram.com/markastudyo",
          },
          {
            label: "TikTok",
            value: "@markastudyo",
            href: "https://tiktok.com/@markastudyo",
          },
        ],
      },
      response: {
        label: "Dönüş Süresi",
        value: "Aynı gün / 24 saat",
        description:
          "Hafta içi gelen mesajlarda çoğu zaman aynı gün, yoğun dönemlerde en geç 24 saat içinde dönüş hedefliyoruz.",
      },
      studio: {
        label: "Çalışma Biçimi",
        value: "Tamamen dijital stüdyo",
        description:
          "Adres paylaşmıyoruz; tüm destek, içerik yönlendirmesi ve sipariş akışı uzaktan, yazılı ve izlenebilir biçimde ilerliyor.",
      },
    },
    form: {
      eyebrow: "Mesaj Hazırlayıcı",
      title: "Bize yaz, doğru yerden başlayalım.",
      subtitle:
        "Kısa birkaç bilgi bırakın; mesajınızı gönderime hazır hale getirelim. İsterseniz mail uygulamanızda açın, isterseniz DM üzerinden devam edin.",
      quickTopicsLabel: "Sık seçilen başlıklar",
      quickTopics: [
        "Tema seçimi",
        "Paket sorusu",
        "Sipariş öncesi",
        "Sipariş sonrası panel",
        "RSVP / misafir takibi",
        "Teknik destek",
      ],
      name: "Ad Soyad",
      email: "E-posta",
      subject: "Konu",
      message: "Mesaj",
      consent:
        "Paylaştığım bilgilerin yalnızca iletişim ve destek amacıyla kullanılmasını kabul ediyorum.",
      placeholders: {
        name: "Adınızı ve soyadınızı yazın",
        email: "ornek@mail.com",
        subject: "Kısaca ne hakkında yazıyorsunuz?",
        message:
          "Sorunuzu veya talebinizi mümkün olduğunca net anlatın. Tema adı, paket tercihi ya da yaşadığınız ekran akışını ekleyebilirsiniz.",
      },
      helper:
        "Bu akış mesajınızı hazırlar. Son adımda mail uygulamanızı açabilir veya sosyal kanala geçebilirsiniz.",
      cta: "Mesajı Hazırla",
    },
    success: {
      badge: "Taslak Hazır",
      title: "Mesajın gönderime hazır.",
      body: (email: string) =>
        `${email} adresini dönüş kanalı olarak ekledik. Şimdi mail uygulamanı açabilir veya aynı özeti sosyal DM ile paylaşabilirsin.`,
      previewLabel: "Hazırlanan içerik",
      primaryCta: "E-posta Uygulamasında Aç",
      secondaryCta: "Instagram'da Yaz",
      tertiaryCta: "Düzenlemeye Dön",
      browseCta: "Tasarımları İncele",
    },
    errors: {
      nameRequired: "Ad soyad alanını doldurun.",
      emailInvalid: "Geçerli bir e-posta adresi girin.",
      subjectRequired: "Konu başlığını en az 3 karakterle yazın.",
      messageRequired: "Mesajınızı biraz daha detaylandırın.",
      consentRequired: "Devam etmek için iletişim onayını verin.",
    },
  },

  footer: {
    tagline: "Dijital Davetiye Stüdyosu",
    links: {
      designs: "Tasarımlar",
      howItWorks: "Nasıl Çalışır",
      pricing: "Fiyatlar",
      reviews: "Yorumlar",
      contact: "İletişim",
    },
    legal: {
      terms: "Kullanım Şartları",
      privacy: "Gizlilik Politikası",
      kvkk: "KVKK Aydınlatma Metni",
      cookies: "Çerez Politikası",
      distance: "Mesafeli Satış Sözleşmesi",
      refund: "İade ve İptal Politikası",
    },
    contact: "Bir sorun mu var? Bize yazın",
    copyright: `© ${new Date().getFullYear()} e-düğün davetiyem. Tüm hakları saklıdır.`,
    madeWith: "Made with love",
    social: {
      instagram: "Instagram",
      tiktok: "TikTok",
    },
  },

  // ---- Invitation-related copy ----

  splash: {
    cta: "Dokunun",
  },

  countdown: {
    title: "Düğüne kalan süre",
    units: {
      days: "GÜN",
      hours: "SAAT",
      minutes: "DAKİKA",
      seconds: "SANİYE",
    },
    expired: "Bugün büyük gün! 🎉",
  },

  rsvp: {
    sectionTitle: "Katılım Bildirimi",
    subtitle: "Düğünümüzde sizi görmekten mutluluk duyarız.",
    attending: "✓ Evet, katılacağım",
    notAttending: "✗ Katılamıyorum",
    submitButton: "Gönder",
    success: {
      attending: (name: string) =>
        `Teşekkürler, ${name}! 🎉 Yanıtınız alındı. Görüşmek üzere!`,
      notAttending: "Yanıtınız alındı. Anlayışınız için teşekkürler.",
    },
    alreadySubmitted:
      "Yanıtınız zaten alındı. Değişiklik için lütfen çiftle iletişime geçin.",
    demoWarning: "Bu bir demo davetiyesidir. Gerçek RSVP gönderilemez.",
    errors: {
      nameRequired: "Ad soyad gereklidir.",
      attendanceRequired: "Katılım durumunuzu seçiniz.",
      guestCountMin: "Kişi sayısı en az 1 olmalıdır.",
      invalidEmail: "Geçerli bir e-posta adresi girin.",
      invalidPhone: "Geçerli bir telefon numarası girin.",
    },
  },

  venue: {
    sectionTitle: "Mekan",
    directionsButton: "Yol Tarifi Al",
    calendarButton: "Takvime Ekle",
  },

  iban: {
    sectionTitle: "Hediye",
    copyButton: "Kopyala",
    copiedFeedback: "Kopyalandı!",
    showButton: "Göster",
    hideButton: "Gizle",
  },

  story: {
    sectionTitle: "Hikayemiz",
    subtitle: "Birlikte başladığımız hikaye...",
  },

  invitationFooter: {
    madeWith: "Made with love",
  },

  demo: {
    banner: "Bu bir demo davetiyesidir.",
    bannerCta: "Kendi davetiyeni oluştur →",
  },

  panel: {
    liveSync: "Yapılan her değişiklik tam zamanlı linkinize yansır",
    lockedSlug: "Link adresi (değiştirilemez)",
    lockedDate: "Link alındıktan sonra düğün tarihi değiştirilemez.",
    tabs: {
      invitation: "Davetiyem",
      guests: "Misafirler",
      settings: "Tasarım",
      links: "Linkler",
    },
    topBar: {
      help: "Yardım",
      preview: "Önizle",
      openLink: "Linkte aç",
      newInvitation: "Yeni",
    },
    guests: {
      attending: "KATILACAK",
      declined: "REDDEDİLDİ",
      searchPlaceholder: "İsimle ara...",
      filters: {
        all: "Tümü",
        attending: "Katılacak",
        pending: "Beklemede",
        declined: "Reddetti",
      },
      exportButton: "Excel'e aktar",
      deleteButton: "Sil",
      addButton: "Misafir ekle",
      listTitle: "Misafir listesi",
    },
    settings: {
      design: {
        title: "TASARIM SEÇ",
        categories: {
          wedding: "Düğün",
          henna: "Kına Gecesi",
          saveTheDate: "Save the Date",
        },
        notice: "Aynı kategori içindeki tasarımlar arasında istediğiniz zaman geçiş yapabilirsiniz.",
      },
      basicInfo: {
        title: "Temel Bilgiler",
        brideName: "Gelin adı",
        groomName: "Damat adı",
        weddingDate: "Düğün tarihi",
        lockedDateWarning: "Link alındıktan sonra düğün tarihi değiştirilemez.",
      },
      time: {
        title: "DÜĞÜN SAATİ",
        toggle: "Saati davetiyede göster",
      },
      visibility: {
        title: "Bilgi kısımları",
      },
      invitationSettings: {
        title: "Davetiye Ayarları",
        rsvp: {
          title: "RSVP AYARLARI",
          hideForm: "RSVP formunu gizle",
          maxTwoGuests: "Davetli sayısı en fazla 2 olsun",
          hideEmail: "E-posta alanını gizle",
          addPhone: "Telefon numarası alanı ekle",
          hideAllergy: "Alerji alanını gizle",
        },
        intro: {
          title: "AÇILIŞ EFEKTİ",
          waxSeal: "Mühür intro kullan",
          envelope: "Zarf + Kapı açılışı",
        },
        monogram: {
          title: "MONOGRAM AÇILIŞI",
          notFound: "Size uygun mühür bulamadık. Özel bir monogram için ekibimizle iletişime geçin.",
          contactBtn: "İletişime geç",
        },
        music: {
          title: "Müzik Seçimi",
          playerHint: "Seçilen müzik intro ile beraber çalar.",
        },
      },
    },
  },
} as const;

export type CopyKey = typeof COPY;
