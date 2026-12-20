/* ==========================================================
   THE ONLY FILE YOU EDIT FOR A NEW WEDDING.
   Everything guests see comes from here.
   ========================================================== */
const weddingConfig = {
  couple: {
    bride: "Մարիա",
    groom: "Գոռ",
    names: "Մարիա & Գոռ",
    initials: "Մ & Գ",
    sealInitials: "ՄԳ",
    invitationText: "Սիրով հրավիրում ենք Ձեզ՝ ներկա գտնվելու մեր կյանքի ամենակարևոր օրվան և կիսելու մեզ հետ այդ գեղեցիկ պահերի ջերմությունն ու երջանկությունը։"
  },

  wedding: {
    // ISO date + time + timezone offset. Armenia = +04:00 (no daylight saving).
    dateTime: "2027-06-21T15:30:00+04:00",
    place: "Արագածոտնի մարզ, Հայաստան",
    rsvpDeadline: "2027-06-15",
    durationHours: 9
  },

  locations: {
    ceremony: {
      heading: "Պսակադրություն",
      name: "Սուրբ Հռիփսիմե եկեղեցի",
      address: "Վաղարշապատ, Արմավիրի մարզ, Հայաստան",
      time: "15:30",
      mapsUrl: "",            // leave empty to build the link from the address
    },
    reception: {
      heading: "Տոնակատարություն",
      name: "Avalon Hall",
      address: "Անկախության 1 փ․ 5/1",
      time: "18:00",
      mapsUrl: "",
    }
  },

  schedule: [
    { time: "15:00", title: "Հյուրերի ընդունում", description: "Սիրով սպասում ենք Ձեզ մեր տոնական օրվա մեկնարկին" },
    { time: "15:30", title: "Պսակադրություն", description: "Պսակադրության արարողություն Սուրբ Հռիփսիմե եկեղեցում" },
    { time: "17:00", title: "Շարժվում ենք տոնակատարության", description: "Հյուրերը մեկնում են հարսանյաց սրահ" },
    { time: "18:00", title: "Հարսանեկան հանդիսություն", description: "Երեկոյի շարունակությունը՝ ջերմ մթնոլորտում և ուրախ տրամադրությամբ" }
  ],

  // BACKGROUND / HERO IMAGES - change any URL or file path here.
  // Local file: "assets/images/hero.jpg"   Online: "https://..."
  images: {
    hero: "assets/images/vintage images copy/IMG_8249.JPG",     // photo behind the ivory plaque
    strip: "assets/images/vintage images copy/IMG_8247.JPG", // wide photo under the countdown
    rsvp: "assets/images/vintage images copy/IMG_8246.JPG",     // photo behind the RSVP envelope
    envelope: "assets/images/velvet.jpg",                     // texture/colour of the envelope (try any burgundy texture)
    seal: "assets/images/wax-seal.png",                       // wax seal on the envelope (transparent PNG)
    flower: "assets/images/flower.png",                       // flower lying on the envelope (transparent PNG)
    frame: "assets/images/frame.png"                          // gold oval frame in the gallery (transparent PNG)
  },

  // OPTIONAL full-section backgrounds. Leave "" to keep the default colour/paper.
  // Sections with a photo get a dark wine overlay so text stays readable (overlay 0 = none, 1 = solid).
  backgrounds: {
    intro: "assets/images/vintage images copy/IMG_8250.JPG", // ONE photo behind the whole envelope screen ("" = plain burgundy). The envelope itself uses images.envelope
    introOverlay: 0.45,   // 0 = photo as is, 1 = solid burgundy. Raise it if the photo is too bright
    countdown: "",
    schedule: "",
    gallery: "",
    dress: "",
    footer: "",
    overlay: 0.8          // darkening used by the other sections when they have a photo
  },

  gallery: [
    "assets/images/gallery/gallery1.JPG",
    "assets/images/gallery/gallery2.JPG",
    "assets/images/gallery/gallery3.JPG",
    "assets/images/gallery/gallery4.JPG",
    "assets/images/gallery/gallery5.JPG",
    "assets/images/gallery/gallery6.JPG"
  ],

  dressCode: {
    title: "Դրես կոդ",
    description: "Մենք ուրախ կլինենք տեսնել Ձեզ ցանկացած հագուստով։ Սակայն երեկոյի ընդհանուր ոճին և տրամադրությանը համահունչ լինելու համար սիրով առաջարկում ենք դիտարկել ստորև ներկայացված գունային երանգները։",
    palette: ["#2B1010", "#5f6132", "#a9a883", "#D9C7A7", "#B8975A"],
    avoid: "Խնդրում ենք խուսափել սպիտակ երանգից։",
    images: []
  },

  rsvp: {
    invitationId: "ED001",
    maxGuests: 4
  },

  music: { file: "assets/music/wedding-song.mp3" },

  integrations: { googleAppsScriptUrl: "https://script.google.com/macros/s/AKfycbyZb53kakgBhx5_6qYYWymid68xHKYZSfPQQ-8hHbkkq_GTbHVkBO5nA2a12pyN6y_myA/exec" },

  months: ["հունվարի","փետրվարի","մարտի","ապրիլի","մայիսի","հունիսի","հուլիսի","օգոստոսի","սեպտեմբերի","հոկտեմբերի","նոյեմբերի","դեկտեմբերի"],
  monthsNominative: ["Հունվար","Փետրվար","Մարտ","Ապրիլ","Մայիս","Հունիս","Հուլիս","Օգոստոս","Սեպտեմբեր","Հոկտեմբեր","Նոյեմբեր","Դեկտեմբեր"],
  weekdaysShort: ["Եր","Եք","Չք","Հգ","Ու","Շբ","Կր"],

  // Every interface string, in Armenian
  ui: {
    pageTitle: "Հարսանեկան հրավեր",
    envelope: { from: "", hint: "Սեղմեք ծրարի վրա՝ բացելու համար", cardLine: "Սիրով հրավիրում ենք Ձեզ" },
    hero: { lead: "Սիրով հրավիրում ենք Ձեզ" },
    countdown: {
      title: "Հավերժությունը սկսվում է",
      days: "օր", hours: "ժամ", minutes: "րոպե", seconds: "վայրկյան",
      passed: "Մեր հարսանիքը կայացավ։ Շնորհակալ ենք, որ մեզ հետ եք։"
    },
    calendar: { add: "Ավելացնել օրացույցին", eventTitle: "Հարսանիք" },
    venues: { title: "Հարսանյաց վայրերը", map: "Բացել քարտեզը" },
    schedule: { title: "Օրվա ընթացքը" },
    gallery: { title: "", close: "Փակել", prev: "Նախորդ նկար", next: "Հաջորդ նկար", imageAlt: "Հարսանեկան լուսանկար" },
    rsvp: {
      title: "Պատասխան",
      deadline: "Խնդրում ենք հաստատել Ձեր ներկայությունը մինչև {date}",
      attendQ: "Կմասնակցե՞ք մեր հարսանիքին",
      yes: "Ուրախությամբ կմասնակցեմ",
      no: "Ցավոք, չեմ կարողանա",
      name: "Ձեր անուն ազգանունը",
      namePh: "Օրինակ՝ Արամ Սարգսյան",
      guestsQ: "Քանի՞ հոգի կգաք այս հրավիրատոմսով",
      guestsHint: "Այս հրավիրատոմսը նախատեսված է առավելագույնը {n} հոգու համար",
      invitedByQ: "Ում կողմից եք հրավիրված",
      groomSide: "Փեսայի կողմից",
      brideSide: "Հարսի կողմից",
      errSide: "Խնդրում ենք ընտրել՝ ում կողմից եք հրավիրված։",
      less: "Պակասեցնել",
      more: "Ավելացնել",
      guestWord: "հոգի",
      extraName: "Ուղեկցողի անուն ազգանունը (ըստ ցանկության)",
        message: "Մաղթանք կամ հաղորդագրություն (ըստ ցանկության)",
      send: "Ուղարկել պատասխանը",
      sending: "Ուղարկվում է…",
      errAttend: "Խնդրում ենք ընտրել՝ կմասնակցե՞ք։",
      errName: "Խնդրում ենք մուտքագրել Ձեր անուն ազգանունը։",
      errSend: "Չհաջողվեց ուղարկել։ Խնդրում ենք ստուգել կապը և փորձել կրկին։",
      thanksYes: "Շնորհակալություն։ Ձեր պատասխանը ստացվել է, անհամբեր սպասում ենք Ձեզ։",
      thanksNo: "Շնորհակալություն պատասխանի համար։ Կցավենք, որ չեք լինելու մեզ հետ։"
    },
    footer: { phrase: "Սերը ամենագեղեցիկ պատմությունն է, որ գրում ենք միասին։", made: "Պատրաստված է սիրով" },
    music: { play: "Միացնել երաժշտությունը", pause: "Դադարեցնել երաժշտությունը", missing: "Երաժշտության ֆայլը չի գտնվել" }
  }
};
