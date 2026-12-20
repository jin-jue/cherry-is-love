// Cherry is Love — Christmas Keepsake Card data (May – Dec 2026)

const CATEGORY_ORDER = [
  "meaningful",
  "sweet",
  "playful",
  "caring",
  "thoughtful",
  "faith",
  "everyday",
  "cheers",
];

const MOOD_META = {
  meaningful: { label: "Meaningful", icon: "🕊️" },
  sweet: { label: "Sweet", icon: "🌸" },
  playful: { label: "Playful", icon: "😆" },
  caring: { label: "Caring", icon: "🫂" },
  thoughtful: { label: "Thoughtful", icon: "💌" },
  faith: { label: "Faith & Prayers", icon: "🙏" },
  everyday: { label: "Everyday & Cozy", icon: "☕" },
  cheers: { label: "Cheers & Dreams", icon: "🎯" },
};

const j = (text) => ({ from: "jin", text });
const c = (text) => ({ from: "cherry", text });

const MOMENTS = [
  // ======================= MEANINGFUL (6) =======================
  {
    id: "grace-over-guilt",
    mood: "meaningful",
    date: "May 11, 2026",
    title: "Grace Over Guilt",
    messages: [
      j("I am not defined by my past, mistakes, and guilt... But by God's grace and love for me. 🥺💯\nThank you so much, my Lord, and to you, my Cherry 🌸🍒\nI will remember this day ✨"),
    ],
    remark: "You probably didn't know it then, but something heavy finally loosened in me that day. I meant every word—I still remember it.",
  },
  {
    id: "surviving-heavy-days",
    mood: "meaningful",
    date: "May 18, 2026",
    title: "Surviving Another Day",
    messages: [
      c("thank you for surviving another day, jin. today was heavy, but you made it through! He’s proud of you, and honestly, so am i! 🤗"),
    ],
    remark: "You had no idea how much I needed to hear that on a heavy day. Thank you for being proud of me, Manding.",
  },
  {
    id: "nick-of-time",
    mood: "meaningful",
    date: "May 8, 2026",
    title: "Just in the Nick of Time",
    messages: [
      j("My Lord... Thank you for allowing us to meet just in the nick of time ✨🙇🏽‍♂️"),
    ],
    remark: "Just two days in, and I was already thanking God for you. Looking back now, I think my heart knew before I did.",
  },
  {
    id: "never-affect-your-worth",
    mood: "meaningful",
    date: "July 20, 2026",
    title: "Your Worth Never Changes",
    messages: [
      c("uhm, gudo... you might not get the everyday reminder of mine anymore, sana you keep yourself grounded and reminded pa rin na it doesn’t—and it will never—affect your worth..."),
      c("so if life ever makes you question your worth, or if you feel like the world has turned its back on you, please remember na there will always be people who believe in you and are quietly cheering for you.\nand above all, there’s Jesus talaga—who has never given up on you and never will.\nlet’s keep going, gudo! of courseee, one step at a time. 🍒🌸\nfighting? FIGHTING! 🫂🫀"),
    ],
    remark: "I kept this one close. On the days life gets loud, I come back to it—and remember someone is quietly cheering for me.",
  },
  {
    id: "knowing-vs-walking",
    mood: "meaningful",
    date: "October 26, 2026",
    title: "You Have Me and Him",
    messages: [
      j("It must've been so hard for you to carry your burdens, lalo na't bata pa ikaw 🙂 pero stay strong and keep the faith din 🫂 you have me and Him 😉 I hope you don't feel alone and forget na what you're doing is actually so beautiful. Keep being yourself, Manding ko. ... Knowing the path is very different and hard from walking the path. Relate na relate ako 💯"),
    ],
    remark: "I meant it, Manding. Whatever you carry, you never have to carry it alone—you have me, and you have Him.",
  },
  {
    id: "healing-presence",
    mood: "meaningful",
    date: "November 22, 2026",
    title: "A Healing Presence",
    messages: [
      c("thank you sa time... ❤️‍🩹"),
      j("Why ❤️‍🩹"),
      j("Salamat din 🫂"),
      c("na-appreciate ko lang... and yeah, parang nakaka-heal lang din ang presence mo. nd just really happy, knowing na someone could spend time talking sa ’kin 😄✌🏻"),
    ],
    remark: "You called my presence healing. Funny—I was thinking the exact same thing about yours.",
  },

  // ======================= SWEET (6) =======================
  {
    id: "day-one-compliment",
    mood: "sweet",
    date: "May 6, 2026",
    title: "Sweet and Lovely on Day One",
    messages: [
      j("Magandang gabi din sa imong tanan 💙"),
      j("Kahit sa picture ba naman, you look so sweet and lovely 🌸"),
      c("hahaha cute naman, “sa imong tanan”? 😭"),
    ],
    remark: "My very first Bisaya slip, and my very first compliment to you. You laughed at the grammar—I hope you smiled at the rest. 🌸",
  },
  {
    id: "ohayo-kakkoii",
    mood: "sweet",
    date: "June 24, 2026",
    title: "Rainy Morning, Office Day",
    messages: [
      j("Maulang umaga sa imoha ✨\nAmping always! 😚\nMago-office ulit ako today 😊"),
      c("hai, ohayōgozaimasu, kakkoii 👨🏻‍🦱👔"),
    ],
    remark: "“Kakkoii,” you said. I may or may not have walked into the office a little taller that morning.",
  },
  {
    id: "kyot-saved",
    mood: "sweet",
    date: "July 7, 2026",
    title: "“Kyot Sha Konyareh”",
    messages: [
      c("’di ko kaya mag-smile na naka-squint ang mga mata. nagmumukha akong ewan 😆 kaya ito na lang\nkyot sha konyareh 🤦🏻‍♀️😆"),
      j("Saved 😊"),
      j("Ang cuteee 😍🤏🏽"),
    ],
    remark: "Saved, and still saved. You really have no idea how cute you are, do you?",
  },
  {
    id: "smile-more",
    mood: "sweet",
    date: "June 27, 2026",
    title: "Smile MooOore",
    messages: [
      c("smile mooOore! let the universe see your smile, gudo! i’m pretty sure every living organism that gets to witness it will have a better day! 🍒🌸"),
    ],
    remark: "Every living organism, ha? Well, whenever I think of you saying this, I end up smiling—so I guess it works.",
  },
  {
    id: "sunday-sticker",
    mood: "sweet",
    date: "November 21, 2026",
    title: "The Sunday Sticker",
    messages: [
      c("ay, really? hahaha pansin ko ring mas nase-send mo siya every sunday, pero i never thought na ako pala naaalala mo kapag sine-sens mo ’yan 😆 kyutsi ☺🤏"),
    ],
    remark: "You noticed my Sunday sticker. Of course it was you I was thinking of—it's always you.",
  },
  {
    id: "kilig-kay-cherry",
    mood: "sweet",
    date: "November 21, 2026",
    title: "Still Happier With You",
    messages: [
      j("Nakakastress din pala kapag walang ginagawa pero pinapasahod 😆\n...\nMas kilig at happy pa din ako kay Cherry 🍒🌸 😁"),
    ],
    remark: "An easy day at work is nice, but nothing beats the kilig of talking to you, Cherry. 🍒🌸",
  },

  // ======================= PLAYFUL (6) =======================
  {
    id: "bisaya-101",
    mood: "playful",
    date: "May 7, 2026",
    title: "Bisaya 101",
    messages: [
      c("may bisaya friends ka siguro. magandang umaga sa “inyong” tanan dapat ’yan, jin. meaning ng “imong” is parang sa akin lang. ang “tanan” naman is lahat. if ako lang babatiin mo, “maayong buntag sa imoha.” ... 😁☺"),
      c("halata naman, jin, na mahilig ka magbasa. galing mo kaya magsalita, tsaka unang napansin ko talaga ’yong tamang paggamit mo ng capitalization at punctuation marks hahaha. ..."),
      j("Thank you for correcting me 🥰 Parents ko marunong sila mag bisaya at ilonggo, naririnig ko lang Hahaha"),
    ],
    remark: "You corrected my Bisaya and complimented my commas in the same night. Best teacher I've ever had—and look, I say “sa imoha” properly now. 😉",
  },
  {
    id: "lord-woke-you-up",
    mood: "playful",
    date: "May 10, 2026",
    title: "Who Woke Whom",
    messages: [
      j("Uhm... Halata sa'kin eh. Abot dito ang energy mo pati ako tuloy nagising ng maaga ☺️"),
      j("Ngayon nalang ulit ako naexcite ng ganito sa Sunday 😅"),
      c("ginising ka ni Lord oy, hindi ako gumising sa’yo 🤣"),
      j("Aba siempre first things first, I thank our Lord for this wonderful morning 🙏🏼"),
      j("Pero kasalanan mo din to"),
    ],
    remark: "You blamed the Lord, I blamed you. Honestly, I didn't mind being woken up early at all.",
  },
  {
    id: "alarmo-uninstall",
    mood: "playful",
    date: "July 7, 2026",
    title: "The Alarm With Missions",
    messages: [
      c("triny ko siya ngayon lang ba.. napatayo talaga ako nang wala sa oras. in-uninstall ko rin siya after hahahaha\nnice ’tong app na ’to kasi may mission siyang papagawa sa’yo before mo ma-off ang alarm mo 😆"),
      c("try mo ’to i-download, para no more “five minutes more” every morning"),
      c("pwede ka mamili ng magiging mission mo. ganda sana yung squat ba 😆 kaso naka-lock"),
    ],
    remark: "You recommended it right after deleting it. I laughed so hard, Manding—only you. 😆",
  },
  {
    id: "baby-lee",
    mood: "playful",
    date: "June 11, 2026",
    title: "Baby Lee",
    messages: [
      j("Pano pala bigkasin si bblee 😁"),
      c("may tinatago ka pala talagang powers"),
      c("baby lee, ganan. ’yan tawag nila sa ’kin nung soafer baby ko pa 😁"),
      c("nadulas ka na 🫣 pero don’t worry, i-keep ko siya 🤫🤫"),
      j("Bagay sayo hanggang ngayon"),
    ],
    remark: "Baby Lee—the nickname from when you were tiny. It still suits you, and I'm glad you kept my little slip. 🤫",
  },
  {
    id: "tikbalang-wedding",
    mood: "playful",
    date: "November 10, 2026",
    title: "Sunny Rain & Tikbalang",
    messages: [
      c("yung ’pag umuulan pero mainit, ibig sabihin may kinakasal na tikbalang ba, gudz? 😆🐴"),
      c("iniwi, thank you rin pala for sharing wisdom along the way, yuj jen. sending appreciation right back sa imoha! 🍒❤️"),
    ],
    remark: "Only you would turn a sunny rain shower into a tikbalang wedding, then thank me for sharing wisdom in the same breath. 🐴😆",
  },
  {
    id: "live-caroling",
    mood: "playful",
    date: "November 21–22, 2026",
    title: "Live Caroling Negotiations",
    messages: [
      c("magaling ako mamasko before, during pandemic. ewan ko na lang ngayon 😆"),
      j("Sample sample sample"),
      j("Samay bahay ang aming bati... 😆"),
      c("pa-practice pa ako para perfect performance ko sa susunod na mag-call tayo 😆"),
      j("Kahit hindi kana magpraktis, aabutan pa din naman kita ng pamasko o candy 😆"),
      c("’di ka ba makapaniwalang sinabi mo ’yan? 😂 wala nang bawian. i’m looking forward to it pa baya gihapon 😆"),
    ],
    remark: "Still waiting on that live caroling sample, by the way. Wala nang bawian, Manding—and your pamasko is ready. 🎶🍬",
  },

  // ======================= CARING (6) =======================
  {
    id: "sunday-peace",
    mood: "caring",
    date: "May 11, 2026",
    title: "Worry Turned Into Prayer",
    messages: [
      j("Yep, naghintay ako, pero no worries... It's okay. Alam kong maraming ganap tuwing Sunday at naisip ko ding baka nakatulog ka na pag-uwi mo, which is tama nga 😆. Nag-worry lang ako sayo ng konti pero I let go of it after I pray for your safety. I'm at peace knowing you're in good hands."),
    ],
    remark: "I did wait, and I did worry a little. But praying for you always brings me peace—it still does.",
  },
  {
    id: "earthquake-prayers",
    mood: "caring",
    date: "June 8–10, 2026",
    title: "Through the Shaking Ground",
    messages: [
      j("I pray for your safety and fast recovery, ano man ang nakaapekto sayo mentally o physically 🙏🏼 At I really hope na safe ang loved ones mo\n...\nIf you need assistance in ANYTHING, sabihin mo lang sa'kin 'wag kang magalinlangan"),
      c("i’m okayyy, okay lang akoo. okay lang kamii. glory to God 🥹🥹🥹"),
      c("thank you nang marami sa prayers"),
      c("dininig ni Lord ang lahat"),
    ],
    remark: "Those were long, quiet days of waiting to hear from you. When you finally said “okay lang kamii,” I could breathe again. Thank You, Lord.",
  },
  {
    id: "rest-in-hands",
    mood: "caring",
    date: "June 17, 2026",
    title: "Rest in Hands That Never Grow Tired",
    messages: [
      c("if pagod na talaga ikaw ngayon, okay na okay lang na bukas mo na replyan yung iba kong messages ha 😆😉👌🏻\nmas better na magpahinga ka muna. baka mapano ka pa jan, hahaha. tsaka don’t forget to rest kay Jesus din. “rest in Hands that never grow tired.” 🥰☝🏻"),
    ],
    remark: "You told me it was okay to reply tomorrow, as long as I rested. “Rest in Hands that never grow tired.” I still hold on to that.",
  },
  {
    id: "restless-nights",
    mood: "caring",
    date: "August 12, 2026",
    title: "For Restless Nights",
    messages: [
      j("Uhm... Minsan napuputol sya at nagigising ako ng maaga"),
      j("Minsan naman may nagbabarenang kapitbahay 😆"),
      c("baka masyado kang maraming gina-ano.. (nakalimutan ko talagog) gina-carry. huwag mo sobrang pagudin sarili mo, gudo.\nuhm... if ever magising ka ulit bigla, pero feeling restless pa rin, mag-pray lang ikaw. 🤗"),
    ],
    remark: "“(Nakalimutan ko talagog) gina-carry.” 😆 Even mid-typo, you were reminding me not to carry too much. I try, Manding, I really do.",
  },
  {
    id: "rainy-doble-ingat",
    mood: "caring",
    date: "August 14, 2026",
    title: "Rainy-Day Reminders",
    messages: [
      j("Sanaul nalang aku pati ngayun maulan pa din ditu 🥲"),
      j("Opo, Manding ko 🥰 doble ingat at binabagalan ko nalang lakad ko 😁 I make sure na kumpleto din po lahat ng gamit ko pag umaalis 😊\nIkaw din po jan kahit di maulan, doble ingat din 😙"),
    ],
    remark: "Rainy mornings always make me think of reminding you to be careful. Doble ingat, always, kahit hindi umuulan. ☔",
  },
  {
    id: "december-check-in",
    mood: "caring",
    date: "December 7–11, 2026",
    title: "Safe, Cute, and Hydrated",
    messages: [
      j("Seresaaa 🌸✨\nMagandang umaga sa imoha!"),
      j("Stay safe, cute, at hydrated lagi 🙂"),
      c("Magandang gabi, Eugene. Ingat ikaw palagi. 🫂"),
      j("Ingats din ikaw palagi. Stay safe, smart, at cute 🌸✨"),
    ],
    remark: "My little December reminders to you, and yours back to me. Ingat ka palagi, Manding—this Christmas and always. 🫂",
  },

  // ======================= THOUGHTFUL (6) =======================
  {
    id: "virtual-flowers",
    mood: "thoughtful",
    date: "May 11, 2026",
    title: "Virtual Flowers at 3 AM",
    messages: [
      c("anyway, do you accept simple gifts tsaka virtual lang din?"),
      c("this is for you, jin 🌷"),
      c("pero virtual flowers ka lang muna, jin 😆"),
      c("welcome gift din ’yan ni Lord sa’yo. deserve mo raw ’yan 😆🥰"),
      j("Pantaboy ko sana sa evil spirits 😄"),
      j("Pag 'di tinanggap, gawin ko nalang wallpaper Hahahaha"),
    ],
    remark: "Flowers at 3 AM, “welcome gift daw ni Lord.” I joked about making them my wallpaper—but I really did treasure them.",
  },
  {
    id: "verse-before-leaving",
    mood: "thoughtful",
    date: "August 23–24, 2026",
    title: "A Verse Before Leaving Home",
    messages: [
      j("Ito ang verse natin for today. Fresh from my app 😊✌🏼"),
      c("i’m sorry i wasn’t able to respond kahapon. pero thank you nang marami talaga for this po. 🥹 i hadn’t even gotten to read a single verse bago umalis ng bahay, kaya thank you for sending this, gudo. 💋"),
    ],
    remark: "I only wanted to share our verse for the day. Knowing it reached you before you even left home made my whole day.",
  },
  {
    id: "home-makeover",
    mood: "thoughtful",
    date: "June 24, 2026",
    title: "Mini Home Makeover",
    messages: [
      j("Congrats pala dahil natapos mo na sa wakas ang iyong mini home makeover 🥳🎉  dahil jan, you deserve some sweet 🧁😊"),
    ],
    remark: "You finally finished your mini home makeover, and I wanted you to feel celebrated for it. You deserved that sweet treat. 🧁",
  },
  {
    id: "season-to-rest",
    mood: "thoughtful",
    date: "November 18, 2026",
    title: "A Season for Everything",
    messages: [
      j("Munting paalala lang sa imoha na, there's time for every season 😊 may oras para magaral o magtrabaho ng husto at may oras din para magpahinga at magpasalamat sa mga nagawa natin 🤗"),
      j("Stay safe, cute, at hydrated"),
      j("No pressure ha, pero goodluck sa exam mo 🎯 praying for your success 🙏🏼"),
      c("i’m vVvery happy kapag gina-ano mo ’to ba 😄❤️‍🔥"),
    ],
    remark: "I know how hard you were studying, so I just wanted to remind you that resting counts too. And you said my reminders make you happy—that made me happy too.",
  },
  {
    id: "pencil-and-bracelet",
    mood: "thoughtful",
    date: "November 28, 2026",
    title: "The Pencil and the Bracelet",
    messages: [
      c("iniwi, bukas na talaga! 🙏🏻 kinakabahan na ako, to be honest. 😭 but i’m trying to trust the preparation i’ve had kahit ’di talaga perfect, and leave the things beyond my control to God. 🙏🏻"),
      c("nga pala... pwede ko ba ipatahal sa’yo itong lapis ko? 😆 dagdag blessings at good luck sana, gudz! 😄🙏🏻"),
      j("Sending my big warm hug 🫂 ❄️✨"),
      j("Galingan mo bukas ha 😚 Tulog ikaw maaga para fresh bukas. At remember na, no matter the result, I'm yours"),
      j("Akin na dali 😆 suotin mo na din tong bracelet ko para hindi lang blessing at goodluck 😊"),
    ],
    remark: "You asked me to sharpen your pencil for luck. Of course I said yes—and added my bracelet too, for extra blessings. ✏️",
  },
  {
    id: "letters-shelf",
    mood: "thoughtful",
    date: "May 11, 2026",
    title: "The Promise of Letters",
    messages: [
      j("Okii 😊 from now on, hmm... Susulatan din kita ng written letters"),
      j("First time 🥺 kaya nanlambot ulit ako 🥰"),
      j("Maraming salamat sayo at kay Lord for that precious gift 🥺"),
    ],
    remark: "That night I promised to write you letters—and I did. Six of them are waiting for you just below. 💌",
  },

  // ======================= FAITH & PRAYERS (6) =======================
  {
    id: "start-with-prayer",
    mood: "faith",
    date: "May 12, 2026",
    title: "Start Your Day With a Prayer",
    messages: [
      c("hi! maayong buntag, jin. start your day with a prayer. ingat today! (⁠☆⁠▽⁠☆⁠)"),
      j("Maayong buntag 🌸🍒✨"),
      j("So sweet 🥰 I appreciate ang pagsend mo ng bible verse, thank you so much 🙇🏽‍♂️"),
    ],
    remark: "“Start your day with a prayer.” Such a simple line, but it changed how my mornings begin.",
  },
  {
    id: "answered-prayer",
    mood: "faith",
    date: "May 11, 2026",
    title: "An Answered Prayer",
    messages: [
      c("aww, really? 🥹 answered prayer din talaga ’yan for me, jin. i prayed talaga kahapon na sana yung message na ip-preach ng pastor namin would somehow match kung ano man yung pinagdadaanan mo ngayon. praise God talagaa 🙌🏻"),
      j("Glory to God ✨\nNgayon lang ako nakarinig ng preaching na soft, so kind and gentle pakinggan. No pressure whatsoever pero tagos sa puso yung message. Thank you talaga, Lord."),
    ],
    remark: "You prayed that the message would meet me where I was—and it did. That still amazes me, Manding.",
  },
  {
    id: "faith-theme",
    mood: "faith",
    date: "May 18, 2026",
    title: "Faith, My Theme This Year",
    messages: [
      j("Gagawing kong main theme itong notes mo (Faith) for this year. I'll take my time to learn, understand, and develop my faith. With your help and the the Lord, siempre 😊."),
      j("Maraming salamat kaayo 🙇🏽‍♂️ ngayon lang ako naliwanagan ng husto. Daming doubts even now, pero I'll take it easy and allow my Self to truly understand faith. To learn to trust in the Lord.\nThank you so much for this well-said reminder ✨ You're really my beautiful angel 🌸🍒✨"),
    ],
    remark: "Your notes became my theme for the whole year. Thank you for helping me learn to trust Him, one small step at a time.",
  },
  {
    id: "psalm-91",
    mood: "faith",
    date: "May 19, 2026",
    title: "We Never Walk Alone",
    messages: [
      c("maayong buntag, jin! 🌼✨"),
      c("📌 | psalm 91:9-13 (NLT) — let us be reminded today that when we make the Lord our refuge, we never walk alone. kahit in fear man, uncertainty, or exhaustion, God promises to protect, guide, and hold us up through every step. ..."),
      c("ingat sa work today and have a pleasant day ahead! don’t forget to take care of yourself too. 🫂✨"),
    ],
    remark: "A verse, a reminder to take care of myself, and a gentle “ingat.” You made ordinary mornings feel looked after.",
  },
  {
    id: "sundays-to-look-forward-to",
    mood: "faith",
    date: "May 21, 2026",
    title: "Sundays Worth Waiting For",
    messages: [
      j("That's too much. Your sweetness is more than enough for me 🍒"),
      j("Yay! Thank you, Lord, sa buhay ng pinakamamahal mong anak na si Cherry 🌸 🍒 Nagiging kaabang-abang na ang aming Sundays 💙✨"),
    ],
    remark: "Because of you, Sundays became something I looked forward to all week. Thank You, Lord, for her. 💙",
  },
  {
    id: "god-who-is-with-you",
    mood: "faith",
    date: "August 20, 2026",
    title: "The Same God",
    messages: [
      c("ingat ka today, and fighting!"),
      c("God who is with her is also the God who is with you, gudo. 🫀"),
    ],
    remark: "“God who is with her is also the God who is with you.” Even far apart, we're held by the same hands.",
  },

  // ======================= EVERYDAY & COZY (6) =======================
  {
    id: "chicken-curry",
    mood: "everyday",
    date: "May 20, 2026",
    title: "Birthday Chicken Curry",
    messages: [
      j("Halaa. Same tayo, lalo na pag si Mama din nagluto 🤤😋 Favorite mo talaga sya? Kasi ako, aside sa fried foods, favorite ko talaga ang chicken curry. Pinapaluto ko sya kay Mama tuwing birthday ko 😊"),
      j("Ano pang favorite foods mo?"),
      j("Ayy hala, ang dami ko na palang nachat 🤭"),
    ],
    remark: "We both love it when Mama cooks, and chicken curry is my birthday meal. Someday I hope we get to share a plate. 🍛",
  },
  {
    id: "goodnight-sleep",
    mood: "everyday",
    date: "May 18, 2026",
    title: "A Good Night That Stayed Till Morning",
    messages: [
      j("Sarap ng tulog ko. Iba pala pakiramdam 'pag may paganong good night 😊 tapos bumungad pa agad paggising 😍"),
    ],
    remark: "Who knew a good night from you could make me sleep that well—and greet me again the moment I woke up?",
  },
  {
    id: "sleepy-goodnight",
    mood: "everyday",
    date: "June 22, 2026",
    title: "Antok Na Me",
    messages: [
      j("Ang pretty at cute pa din ✨😍🤏"),
      j("Kuhang kuha ulit ah 😆"),
      j("Antok na me.\nGood night, Manding ko. Tulog mahimbing 😚"),
    ],
    remark: "Half asleep, but I still made sure to tell you good night. Tulog mahimbing, Manding ko. 😚",
  },
  {
    id: "morning-coffee",
    mood: "everyday",
    date: "July 7, 2026",
    title: "Coffee Before Work",
    messages: [
      c("magkakape na ako, gudo 😁☕\ningat ikaw sa work, pogi. tsaka enjoy your day! 🥰💞"),
    ],
    remark: "Your morning coffee, and a little “ingat” for my workday. Small things like this make ordinary days warm. ☕",
  },
  {
    id: "beef-soup-rain",
    mood: "everyday",
    date: "August 14, 2026",
    title: "Beef Soup on a Rainy Day",
    messages: [
      j("Ano chika? 😁"),
      j("Uhm... Pinakuluan ko lang yung sinabawan kong parts ng beef na matitigas tapos ayun na ginawa kong dinner na masabaw 😊 satisfying naman sya kahit walang ibang ingredients 🤤"),
      j("Nakakaluto kapa ba, Deng, kahit medyo busy na ikaw sa school acitivities mo? 😊"),
    ],
    remark: "A simple beef soup for dinner, rain outside, and me wondering if you still find time to cook. Cozy little days like that.",
  },
  {
    id: "journaling-nights",
    mood: "everyday",
    date: "November 2, 2026",
    title: "Sunday Night Journaling",
    messages: [
      j("Galing naman talaga oo 🙂\nSinusulat ko din lahat ng mga nasa isip ko lalo kapag madami na sila at non-stop 😁 usually, every Sunday night lang ako nagjo-journal pero kapag madami ng laman ang aking maynd, gina-write down ko na din sila. Pansin ko, laking tulong din sya sa pagtulog 😊"),
      j("Uhm... Manding ko 🌸... if you have time, panoorin at intindi mo yung The Matrix movie 😊 ... Pero sabi ko nga sayo dati, kapag naintindihan mo na... Don't dive deep into the rabbit hole alone — isama mo ako Hahaha"),
    ],
    remark: "Journaling on Sunday nights helps me sleep. And remember—if you ever go down the rabbit hole, take me with you. 🐇",
  },

  // ======================= CHEERS & DREAMS (6) =======================
  {
    id: "promotion-peace",
    mood: "cheers",
    date: "June 2, 2026",
    title: "Congrats at 2:55 AM",
    messages: [
      c("tulog na ’ko, eugene"),
      c("nagpapasalamat ako nang husto kay Jesus dahil sa sobrang blessings at muling opportunity na ito 🍒🌸\nthank you dahil finally... soafer happy at peaceful na rin ako ulit : D\nat CONGRATS pala sa promotion mo sa work! soafer deserve mo ’yan, eugene! 🫡\nHe’s proud of you, and so am i. 🩷✨"),
    ],
    remark: "You said you were going to sleep, then stayed to congratulate me. Thank you for cheering for me even at 2:55 AM. 🫡",
  },
  {
    id: "app-story",
    mood: "cheers",
    date: "July 10, 2026",
    title: "The Story Behind the App",
    messages: [
      c("..🤭🤭\nbukod sa hardworking at pogi... talented ka rin. naks naman. ano pa bang tinatago mo, jin, ha 😆😍"),
      c("fighting! 😁😁💪🏻"),
      c("ano pala ang goal mo for this app, gudoo? nacurious ako, hihi. what’s the story behind this app? paano mo naisip gawin ’to? 🤭🤭😍"),
      j("Mahaba habang story 😊 kwento kayo sayo sa sunod"),
    ],
    remark: "You asked about the story behind my app. It is a long story—and I'm happy you're part of it now.",
  },
  {
    id: "proud-presentation",
    mood: "cheers",
    date: "July 29, 2026",
    title: "Facing It Head On",
    messages: [
      j("Wow naman, ikaw na nagpresent tapos last pa 😆 pakaswerte nga naman talaga ni Manding ko o’"),
      j("Pero I'm vvv proud sayo kasi you did not fade away at hinarap ang challenge head on (kahit no choices 😁) deserve ang pahinga at tulog ng mahimbing 🤗\nPraise God ✨"),
    ],
    remark: "You presented, and you went last. I teased you a little, but I was so proud of how you faced it head on.",
  },
  {
    id: "number-one-fan",
    mood: "cheers",
    date: "August 24, 2026",
    title: "Your Number One Fan",
    messages: [
      c("iniwi, halatang gumanda lalo ang app mo, ah. 🤩👏🏻\nmay balak ka bang i-publish ’yan para magamit din ng ibang tao sa google play store, gudo, or for personal use mo lang siya? let me know, ah, kapag ip-publish mo na siya publicly. i’ll be your number one fan, hehe. 😉🤭🤗\nkeep creating amazing things, gudo! 🙇🏻‍♀️🫶"),
    ],
    remark: "“I'll be your number one fan.” You already are, Manding—you were the very first. Keep cheering for me, okay?",
  },
  {
    id: "the-matrix-secret-install",
    mood: "cheers",
    date: "September 21, 2026",
    title: "The Secret Matrix Install",
    messages: [
      c("...hinahanap ko pa yung notes sa app mo, tapos ang nakita ko yung may nakalagay na “problems” & “exam nerves.” dali-dali ko namang isinulat dun yung mga naiisip at nararamdaman ko habang fresh pa at overflowing na rin, hahaha. ..."),
      c("i used my bro’s phone kanina nung in-install ko ’to, then in-uninstall ko rin nung nagising siya kasi ayaw niyang pinakikialaman ko yung gamit niya. sobrang nabitin ako sa pag-explore. 😭"),
      c("hihimatayin ako sa ganda ng “the matrix” mo. ay, over. 😆\nbut really—i’m amazed jud kaayo! you’re so wow!"),
      c("... i’m happy that i got to be the first person you shared this with, gudo. you remembered what you promised me—and actually did it.\nthank you for sharing your app with me. 🥹🫰\nyou have my support. padayon! 💋"),
    ],
    remark: "You borrowed your brother's phone just to try The Matrix, and you were the first person I shared it with—just like I promised. Padayon, always. 💋",
  },
  {
    id: "fudgee-bar",
    mood: "cheers",
    date: "November 11, 2026",
    title: "Pre-Test Pep Talk",
    messages: [
      c("...yung kinakalungkot ko talaga ay ano. yung na-realize kong i’m not lucky when it comes to guessing answers in multiple-choice questions. 😭🙏 sobrang baba talaga ng scores ko, haha na huhu..."),
      j("Keri lang yan. Gusto mo turuan kita manghula? 😆 Jan ako magaling lalo na pag multiple choice Hahahaha"),
      j("Hmm... Confident akong makapasa kapag multiple choice ang mga tanong pero let's see  kung pano ko ba ginagawa yon 🤔\nTingin ko ito yung mga dapat mong i-check: 1. Yung pinaka mahabang sentence 2. Yung unang sagot na pumasok sa isip mo 3. Yung pinakarelated o similar sa tanong 4. Sagutan mo agad yung alam mo o confident ka at ihuli yung mga mahihirap na tanong 5. Sleep well before exam. Sa sleep naco-consolidate lahat ng learnings. Active recall sa reviewers"),
      j("Accomplishment yang 7/60 ah Hahahaha 😙 wag ka magdwell sa feeling down ha. May fudgee bar pa din naman eh 😊"),
    ],
    remark: "You were sad about your pre-test scores, so I offered guessing lessons—and reminded you there's always Fudgee Bar. I believe in you, always. 🍫",
  },
];

const LETTERS = [
  {
    icon: "🕊️",
    title: "A Letter of Faith",
    date: "June 10, 2026",
    note: "Written right after the earthquake—a steady prayer of protection and peace.",
  },
  {
    icon: "❄️",
    title: "For My Pretty Little Cherry",
    date: "July 2, 2026",
    note: "A cozy letter paired with a little guide on how to craft beautiful letters of her own.",
  },
  {
    icon: "🌙",
    title: "Under the Same Moon",
    date: "Keepsake Edition",
    note: "A quiet promise across the night sky—different cities, same gentle moon overhead.",
  },
  {
    icon: "💗",
    title: "From My Heart to Your Safe Keeping",
    date: "Interactive Card",
    note: "Tap-the-heart interactive keepsake made to be opened slowly, one swipe at a time.",
  },
  {
    icon: "✨",
    title: "Your Words, My Replies",
    date: "Welcome Back",
    note: "A thoughtful welcome-back card answering her words with patience and warmth.",
  },
  {
    icon: "🌸",
    title: "Cherry Blossom Letter to My Manding",
    date: "Blossom Keepsake",
    note: "Petals, softness, and a nickname that stuck through every season of 2026.",
  },
];

// ==========================================================================
// Theme Management (Two-state toggle: Snowy Dark <-> Cherry Light)
// ==========================================================================
const THEME_KEY = "cherry-is-love-theme";
const LEGACY_THEME_KEY = "snow-cherry-theme";
const root = document.documentElement;
const themeMeta = document.querySelector('meta[name="color-scheme"]');
const themeToggleBtn = document.getElementById("theme-toggle");
const themeToggleLabel = document.getElementById("theme-toggle-label");

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || localStorage.getItem(LEGACY_THEME_KEY);
  } catch {
    return null;
  }
}

function getActiveTheme() {
  return root.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme, persist = false) {
  root.dataset.theme = theme;
  if (themeMeta) themeMeta.content = persist ? theme : "light dark";
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }
  const isDark = theme === "dark";
  themeToggleLabel.textContent = isDark ? "❄️ Snowy Dark" : "🍒 Cherry Light";
  themeToggleBtn.setAttribute(
    "aria-label",
    isDark ? "Switch to Cherry Light theme" : "Switch to Snowy Dark theme"
  );
  resetParticles();
}

themeToggleBtn?.addEventListener("click", () => {
  applyTheme(getActiveTheme() === "dark" ? "light" : "dark", true);
});

// React to OS theme changes if user hasn't pinned a choice
const darkMedia = window.matchMedia?.("(prefers-color-scheme: dark)");
darkMedia?.addEventListener("change", (e) => {
  if (!readStoredTheme()) {
    applyTheme(e.matches ? "dark" : "light", false);
  }
});

// ==========================================================================
// Render Moments & Letters
// ==========================================================================
const momentsGrid = document.getElementById("moments-grid");
const momentCountEl = document.getElementById("moment-count");
const filterPills = document.querySelectorAll(".filter-pill");

function renderMoments(mood) {
  const filtered = mood === "all" ? MOMENTS : MOMENTS.filter((m) => m.mood === mood);

  if (momentCountEl) {
    momentCountEl.textContent =
      mood === "all"
        ? "Showing all " + filtered.length + " keepsake moments"
        : "Showing " + filtered.length + " " + MOOD_META[mood].label.toLowerCase() + " moments";
  }

  momentsGrid.innerHTML = "";
  const frag = document.createDocumentFragment();

  for (const item of filtered) {
    const meta = MOOD_META[item.mood];
    const card = document.createElement("article");
    card.className = "moment-card";
    card.dataset.id = item.id;

    const bubblesHtml = item.messages
      .map((m) => {
        const isJin = m.from === "jin";
        const senderLabel = isJin ? "❄️ Jin" : "🍒 Cherry";
        return (
          '<div class="chat-bubble ' + (isJin ? "from-jin" : "from-cherry") + '">' +
            '<div class="chat-sender">' + senderLabel + "</div>" +
            '<p class="chat-text">' + escapeHtml(m.text) + "</p>" +
          "</div>"
        );
      })
      .join("");

    card.innerHTML =
      '<div class="moment-meta">' +
        '<span class="mood-badge">' + meta.icon + " " + meta.label + "</span>" +
        '<span class="moment-date">' + escapeHtml(item.date) + "</span>" +
      "</div>" +
      '<h3 class="moment-title">' + escapeHtml(item.title) + "</h3>" +
      '<div class="chat-thread">' + bubblesHtml + "</div>" +
      '<div class="moment-remark">' +
        '<span class="remark-mark" aria-hidden="true">✦</span>' +
        '<p class="remark-text">' + escapeHtml(item.remark) + "</p>" +
      "</div>";
    frag.appendChild(card);
  }

  momentsGrid.appendChild(frag);
}

function renderLetters() {
  const lettersGrid = document.getElementById("letters-grid");
  if (!lettersGrid) return;
  lettersGrid.innerHTML = LETTERS.map(
    (l) =>
      '<article class="letter-tile">' +
        '<span class="letter-icon" aria-hidden="true">' + l.icon + "</span>" +
        '<span class="letter-date">' + escapeHtml(l.date) + "</span>" +
        '<h3 class="letter-name">' + escapeHtml(l.title) + "</h3>" +
        '<p class="letter-note">' + escapeHtml(l.note) + "</p>" +
      "</article>"
  ).join("");
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const mood = pill.dataset.mood || "all";
    filterPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle("is-active", active);
      p.setAttribute("aria-selected", String(active));
    });
    renderMoments(mood);
  });
});

// ==========================================================================
// Ambient Canvas: Gentle Snowflakes (Snowy Dark) & Cherry Petals (Cherry Light)
// ==========================================================================
const canvas = document.getElementById("ambient-canvas");
const ctx = canvas?.getContext("2d");
const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
let particles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticle(randomY = false) {
  const isDark = getActiveTheme() === "dark";
  return {
    x: Math.random() * window.innerWidth,
    y: randomY ? Math.random() * window.innerHeight : -16,
    r: isDark ? 1.4 + Math.random() * 2.8 : 3.5 + Math.random() * 4.5,
    vy: isDark ? 0.35 + Math.random() * 0.75 : 0.45 + Math.random() * 0.75,
    vx: (Math.random() - 0.5) * 0.45,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    opacity: isDark ? 0.25 + Math.random() * 0.45 : 0.22 + Math.random() * 0.3,
  };
}

function resetParticles() {
  if (!canvas || !ctx) return;
  resizeCanvas();
  const count = Math.min(48, Math.max(22, Math.floor(window.innerWidth / 28)));
  particles = Array.from({ length: count }, () => createParticle(true));
}

function drawFrame() {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const isDark = getActiveTheme() === "dark";
  for (const p of particles) {
    p.y += p.vy;
    p.x += p.vx + Math.sin(p.angle) * 0.25;
    p.angle += p.spin;

    if (p.y > canvas.height + 20) {
      p.y = -16;
      p.x = Math.random() * canvas.width;
    }
    if (p.x > canvas.width + 20) p.x = -20;
    if (p.x < -20) p.x = canvas.width + 20;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.globalAlpha = p.opacity;

    if (isDark) {
      ctx.fillStyle = "#e0f2fe";
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.rotate(p.angle);
      ctx.fillStyle = "#f472b6";
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  requestAnimationFrame(drawFrame);
}

window.addEventListener("resize", resizeCanvas);

// Initialize
applyTheme(getActiveTheme(), false);
renderMoments("all");
renderLetters();

if (canvas && ctx && !prefersReducedMotion?.matches) {
  resetParticles();
  drawFrame();
}
