// Cherry is Love — Interactive Christmas Letter Gift Data (May – Dec 2026)
// Every single moment is a true two-sided exchange (both Jin and Cherry),
// enriched with real Telegram reply quotes and real chat GIFs/memes.

const CHAPTERS = [
  { id: "meaningful", label: "Meaningful", icon: "🕊️", intro: "The quiet, honest nights that stayed with me long after we said good night." },
  { id: "sweet", label: "Sweet", icon: "🌸", intro: "Little compliments, soft smiles, and moments that made my heart do a flip." },
  { id: "playful", label: "Playful", icon: "😆", intro: "Bisaya lessons, chaotic alarms, tikbalang weddings, and live caroling deals." },
  { id: "caring", label: "Caring", icon: "🫂", intro: "Prayers through earthquakes, rainy-day reminders, and looking out for each other." },
  { id: "thoughtful", label: "Thoughtful", icon: "💌", intro: "3 AM virtual flowers, sharpened pencils, and remembering the smallest things." },
  { id: "faith", label: "Faith & Prayers", icon: "🙏", intro: "How you gently walked beside me as faith became my theme for the year." },
  { id: "everyday", label: "Everyday & Cozy", icon: "☕", intro: "Chicken curry, morning coffee, beef soup in the rain, and sleepy good nights." },
  { id: "cheers", label: "Cheers & Dreams", icon: "🎯", intro: "Rooting for each other’s wins, building The Matrix, and pre-test pep talks." },
];

const j = (text, opts = {}) => ({ from: "jin", text, ...opts });
const c = (text, opts = {}) => ({ from: "cherry", text, ...opts });

const MOMENTS = [
  // ======================= 1. MEANINGFUL (5) =======================
  {
    id: "grace-over-guilt",
    chapter: "meaningful",
    date: "May 11, 2026",
    title: "Grace Over Guilt",
    messages: [
      j("I am not defined by my past, mistakes, and guilt... But by God's grace and love for me. 🥺💯\nThank you so much 🙇🏽‍♂️, my Lord, and to you, my Cherry 🌸🍒\nI will remember this day ✨", { time: "1:28 PM" }),
      c("aww, really? 🥹 answered prayer din talaga ’yan for me, jin. i prayed talaga kahapon na sana yung message na ip-preach ng pastor namin would somehow match kung ano man yung pinagdadaanan mo ngayon. praise God talagaa 🙌🏻", {
        time: "8:58 PM",
        replyTo: { from: "jin", text: "Bakit swak na swak yung topic sa what I've been carrying all this time 😭" },
      }),
      c("", {
        time: "9:00 PM",
        replyTo: { from: "jin", text: "I am not defined by my past, mistakes, and guilt..." },
        media: { type: "video", src: "assets/media/hihihihi.mp4", alt: "Warm shy smile reaction GIF" },
      }),
    ],
    remark: "You probably didn't know it then, but something heavy finally loosened in me that day. Knowing you had prayed for it beforehand still gives me chills.",
  },
  {
    id: "surviving-heavy-days",
    chapter: "meaningful",
    date: "May 18, 2026",
    title: "Surviving Another Day",
    messages: [
      j("So happy to talk to you ulit 😊", { time: "10:59 PM" }),
      c("thank you for surviving another day, jin. today was heavy, but you made it through! He’s proud of you, and honestly, so am i! 🤗", {
        time: "11:02 PM",
        replyTo: { from: "jin", text: "Alam mo namang I do things alone diba. Mabigat..." },
      }),
      c("", {
        time: "11:02 PM",
        replyTo: { from: "jin", text: "So happy to talk to you ulit 😊" },
        media: { type: "video", src: "assets/media/yay.mp4", alt: "Cheerful yay GIF" },
      }),
      j("Sure 👌🏼 kaso wala ata akong pic na nakapang work, kadalasan kasi wfh nakapangbahay lang 😆", { time: "11:02 PM" }),
    ],
    remark: "You had no idea how much I needed to hear that on a heavy night. Thank you for being proud of me, Manding.",
  },
  {
    id: "never-affect-your-worth",
    chapter: "meaningful",
    date: "July 20, 2026",
    title: "Your Worth Never Changes",
    messages: [
      c("", { time: "10:49 AM", media: { type: "video", src: "assets/media/thinking-hugs.mp4", alt: "Thinking of you hugs GIF" } }),
      c("uhm, gudo... you might not get the everyday reminder of mine anymore, sana you keep yourself grounded and reminded pa rin na it doesn’t—and it will never—affect your worth...\n\nso if life ever makes you question your worth, please remember na there will always be people who believe in you and are quietly cheering for you. and above all, there’s Jesus talaga—who has never given up on you and never will. fighting? FIGHTING! 🫂🫀", { time: "11:11 AM" }),
      c("", { time: "11:32 AM", media: { type: "video", src: "assets/media/chiikawa-usagi.mp4", alt: "Chiikawa cheering GIF" } }),
      j("Super creative mo talaga 🍒 I'm vvv proud 😊 Thank you for sharing this! I think, para sa'kin talaga 'to 😁", { time: "Next morning" }),
    ],
    remark: "I kept this one close. Whenever life gets loud or busy, I read this again and remember someone is quietly cheering for me.",
  },
  {
    id: "knowing-vs-walking",
    chapter: "meaningful",
    date: "October 26, 2026",
    title: "You Have Me and Him",
    messages: [
      j("Cherry 🥹 sending my virtual hug 🫂", {
        time: "10:57 PM",
        replyTo: { from: "cherry", text: "yk what, gudo? i guess i’m also in a phase of..." },
      }),
      j("", { time: "10:57 PM", media: { type: "video", src: "assets/media/support-hug.mp4", alt: "Daily dose of support hug GIF" } }),
      j("It must've been so hard for you to carry your burdens, lalo na't bata pa ikaw 🙂 pero stay strong and keep the faith din 🫂 you have me and Him 😉 Knowing the path is very different and hard from walking the path. Relate na relate ako 💯", { time: "11:08 PM" }),
      c("happy sunday! allow yourself to hear His Word today, gudo, bcs you have the right to have the mind of Christ. 🕊❤️‍🩹", { time: "Nov 1" }),
    ],
    remark: "I meant every word, Manding. Whatever you carry, you never have to carry it alone—you have me, and you have Him.",
  },
  {
    id: "healing-presence",
    chapter: "meaningful",
    date: "November 22, 2026",
    title: "A Healing Presence",
    messages: [
      c("thank you sa time... ❤️‍🩹", { time: "12:38 AM" }),
      j("Why ❤️‍🩹", { time: "12:39 AM" }),
      j("Salamat din 🫂", { time: "12:40 AM" }),
      c("na-appreciate ko lang... and yeah, parang nakaka-heal lang din ang presence mo. nd just really happy, knowing na someone could spend time talking sa ’kin 😄✌🏻", {
        time: "12:41 AM",
        replyTo: { from: "jin", text: "Why ❤️‍🩹" },
      }),
      j("🍒🌸✨", { time: "12:43 AM" }),
    ],
    remark: "You called my presence healing. Funny—I was thinking the exact same thing about yours.",
  },

  // ======================= 2. SWEET (5) =======================
  {
    id: "day-one-compliment",
    chapter: "sweet",
    date: "May 6, 2026",
    title: "Sweet and Lovely on Day One",
    messages: [
      j("Magandang gabi din sa imong tanan 💙", { time: "6:36 PM" }),
      j("Kahit sa picture ba naman, you look so sweet and lovely 🌸", { time: "6:38 PM" }),
      c("hahaha cute naman, “sa imong tanan”? 😭", {
        time: "6:41 PM",
        replyTo: { from: "jin", text: "Magandang gabi din sa imong tanan 💙" },
      }),
      c("thank you, jin 🥰", {
        time: "6:41 PM",
        replyTo: { from: "jin", text: "Kahit sa picture ba naman, you look so sweet and lovely 🌸" },
      }),
    ],
    remark: "My very first Bisaya slip, and my very first compliment to you. You laughed at my grammar—and still gave me that sweet thank you. 🌸",
  },
  {
    id: "not-until-you-sang-it",
    chapter: "sweet",
    date: "May 14, 2026",
    title: "Not Until You Sang It",
    messages: [
      c("hindi ko agad na-realize na sobrang ganda pala ng kantang ’yon... not until you sang it.", { time: "9:57 AM" }),
      c("", { time: "9:57 AM", media: { type: "video", src: "assets/media/pepe-shy.mp4", alt: "Shy Pepe meme GIF" } }),
      j("", {
        time: "12:43 PM",
        replyTo: { from: "cherry", text: "hindi ko agad na-realize na sobrang ganda pala ng kantang ’yon..." },
        media: { type: "video", src: "assets/media/sunoo-enhypen.mp4", alt: "Blushing happy reaction GIF" },
      }),
      j("Kinakabahan pa'ko nyan kahit bigay todo na 😆\nGusto mo i-duet natin? 🤫", { time: "12:51 PM" }),
    ],
    remark: "I was so nervous singing that, and then you hit me with that line and the shy Pepe GIF. My offer for a duet still stands, by the way. 🎶",
  },
  {
    id: "ohayo-kakkoii",
    chapter: "sweet",
    date: "June 24, 2026",
    title: "Ohayōgozaimasu, Kakkoii",
    messages: [
      j("Maulang umaga sa imoha ✨\nAmping always! 😚\nMago-office ulit ako today 😊", { time: "9:12 AM" }),
      c("hai, ohayōgozaimasu, kakkoii 👨🏻‍🦱👔", { time: "10:47 AM" }),
    ],
    remark: "“Kakkoii,” you said. I may or may not have walked into the office a little taller that rainy morning.",
  },
  {
    id: "kyot-saved",
    chapter: "sweet",
    date: "July 7, 2026",
    title: "“Kyot Sha Konyareh”",
    messages: [
      c("’di ko kaya mag-smile na naka-squint ang mga mata. nagmumukha akong ewan 😆 kaya ito na lang\nkyot sha konyareh 🤦🏻‍♀️😆", { time: "2:02 PM" }),
      c("", { time: "2:03 PM", media: { type: "video", src: "assets/media/fading-cat.mp4", alt: "Fading cat meme GIF" } }),
      j("Saved 😊", {
        time: "10:14 PM",
        replyTo: { from: "cherry", text: "’di ko kaya mag-smile na naka-squint ang mga mata..." },
      }),
      j("Ang cuteee 😍🤏🏽", { time: "10:15 PM" }),
    ],
    remark: "You sent the disappearing cat GIF out of shyness, and I immediately hit save. You really have no idea how cute you are.",
  },
  {
    id: "sunday-sticker-jeo",
    chapter: "sweet",
    date: "November 21, 2026",
    title: "“Dapat Sa’kin Lang”",
    messages: [
      j("Mas kilig at happy pa din ako kay Cherry 🍒🌸 😁\nI'm rooting for you", { time: "10:11 PM" }),
      c("", {
        time: "10:22 PM",
        replyTo: { from: "jin", text: "I'm rooting for you" },
        media: { type: "video", src: "assets/media/thank-you-po.mp4", alt: "Thank you po meme GIF" },
      }),
      c("ay, really? hahaha pansin ko ring mas nase-send mo siya every sunday, pero i never thought na ako pala naaalala mo kapag sine-sens mo ’yan 😆 kyutsi ☺🤏", { time: "10:24 PM" }),
      c("masubukan ko nga ring manood ng jeolee clips 😆", { time: "10:25 PM" }),
      c("", { time: "10:25 PM", media: { type: "video", src: "assets/media/muhehehe.mp4", alt: "Mischievous muhehehe GIF" } }),
      j("Waggg. Baka mainlove ka kay Jeo, dapat sa'kin lang", {
        time: "10:28 PM",
        replyTo: { from: "cherry", text: "masubukan ko nga ring manood ng jeolee clips 😆" },
      }),
    ],
    remark: "First you caught on to my Sunday sticker, then you hit me with the muhehehe GIF. Yes, I got a tiny bit jealous—dapat sa'kin lang. 😉",
  },

  // ======================= 3. PLAYFUL (5) =======================
  {
    id: "bisaya-101",
    chapter: "playful",
    date: "May 7, 2026",
    title: "Bisaya 101 & Grammar Praise",
    messages: [
      c("may bisaya friends ka siguro. magandang umaga sa “inyong” tanan dapat ’yan, jin. meaning ng “imong” is parang sa akin lang. ang “tanan” naman is lahat. if ako lang babatiin mo, “maayong buntag sa imoha.” 😁☺", {
        time: "10:12 PM",
        replyTo: { from: "jin", text: "Haba ahh HAHAHAHA magandang umaga sa imong tanan 💙" },
      }),
      c("halata naman, jin, na mahilig ka magbasa. galing mo kaya magsalita, tsaka unang napansin ko talaga ’yong tamang paggamit mo ng capitalization at punctuation marks hahaha.", { time: "10:24 PM" }),
      j("Thank you for correcting me 🥰 Parents ko marunong sila mag bisaya at ilonggo, naririnig ko lang Hahaha", { time: "11:49 PM" }),
    ],
    remark: "You corrected my Bisaya and praised my commas in the exact same night. Best teacher I've ever had—look, I say “sa imoha” properly now. 😉",
  },
  {
    id: "lord-woke-you-up",
    chapter: "playful",
    date: "May 10, 2026",
    title: "Who Woke Whom",
    messages: [
      j("Uhm... Halata sa'kin eh. Abot dito ang energy mo pati ako tuloy nagising ng maaga ☺️\nNgayon nalang ulit ako naexcite ng ganito sa Sunday 😅", { time: "8:16 AM" }),
      j("", { time: "8:18 AM", media: { type: "video", src: "assets/media/hello-hi.mp4", alt: "Playful hello hi animation" } }),
      c("ginising ka ni Lord oy, hindi ako gumising sa’yo 🤣", {
        time: "8:18 AM",
        replyTo: { from: "jin", text: "Abot dito ang energy mo pati ako tuloy nagising ng maaga ☺️" },
      }),
      j("Aba siempre first things first, I thank our Lord for this wonderful morning 🙏🏼\nPero kasalanan mo din to 🤏🏼😆", { time: "8:19 AM" }),
    ],
    remark: "You credited the Lord, I blamed you too. Honestly, I didn't mind waking up early at all when it meant talking to you.",
  },
  {
    id: "baby-lee",
    chapter: "playful",
    date: "June 11, 2026",
    title: "The Baby Lee Secret",
    messages: [
      j("Pano pala bigkasin si bblee 😁", { time: "1:54 AM" }),
      c("may tinatago ka pala talagang powers", { time: "1:54 AM" }),
      c("baby lee, ganan. ’yan tawag nila sa ’kin nung soafer baby ko pa 😁", {
        time: "1:55 AM",
        replyTo: { from: "jin", text: "Pano pala bigkasin si bblee 😁" },
      }),
      j("", { time: "1:55 AM", media: { type: "video", src: "assets/media/its-a-secret.mp4", alt: "It's a secret GIF" } }),
      c("nadulas ka na 🫣 pero don’t worry, i-keep ko siya 🤫🤫", { time: "1:56 AM" }),
      j("Bagay sayo hanggang ngayon", {
        time: "1:56 AM",
        replyTo: { from: "cherry", text: "baby lee, ganan. ’yan tawag nila sa ’kin nung soafer baby ko pa 😁" },
      }),
    ],
    remark: "Baby Lee—the nickname from when you were tiny. It still suits you, and I'm glad you kept my little secret. 🤫",
  },
  {
    id: "live-caroling",
    chapter: "playful",
    date: "November 21–22, 2026",
    title: "Live Caroling Negotiations",
    messages: [
      c("magaling ako mamasko before, during pandemic. ewan ko na lang ngayon 😆", { time: "11:53 PM" }),
      j("Sample sample sample\nSamay bahay ang aming bati... 😆", { time: "11:54 PM" }),
      c("pa-practice pa ako para perfect performance ko sa susunod na mag-call tayo 😆", {
        time: "11:55 PM",
        replyTo: { from: "jin", text: "Sample sample sample" },
      }),
      c("", { time: "11:55 PM", media: { type: "video", src: "assets/media/caroling-dance.mp4", alt: "Funny dance meme GIF" } }),
      j("Kahit hindi kana magpraktis, aabutan pa din naman kita ng pamasko o candy 😆", { time: "11:57 PM" }),
      c("’di ka ba makapaniwalang sinabi mo ’yan? 😂 wala nang bawian. i’m looking forward to it pa baya gihapon 😆", { time: "12:03 AM" }),
    ],
    remark: "Still waiting on that live caroling sample, by the way. Wala nang bawian, Manding—and your pamasko is ready. 🎶🍬",
  },
  {
    id: "tumbling-and-dabog",
    chapter: "playful",
    date: "December 2, 2026",
    title: "Tumbling & Roof-Climbing Season",
    messages: [
      j("Pag wala, tulungan nalang kita sa mga gawain mo 😁\nIkaw ba ulit bubuhat sa grupo mo? 😁", { time: "10:47 PM" }),
      c("tank yo, yu jen imnida 🫂💋\nkeribels lang ’to oych. nag-iinarte lang talaga ako 😄 sarap lang talaga magdabog, mag-tumbling, at umakyat ng bubong ngayon ☹️🌬️", {
        time: "10:50 PM",
        replyTo: { from: "jin", text: "Pag wala, tulungan nalang kita sa mga gawain mo 😁" },
      }),
      j("Sample nga ng tumbling at dabog", { time: "10:51 PM" }),
      c("’di ah. ’di na nga ako nag-aambag eh. 😭 they asked me kanina if gusto ko ba raw mag-present bukas, naks, syempre naman—hindi", {
        time: "10:52 PM",
        replyTo: { from: "jin", text: "Ikaw ba ulit bubuhat sa grupo mo? 😁" },
      }),
    ],
    remark: "Even when you're stressed before a defense, you still make me laugh out loud. Still waiting on that tumbling sample too. 😆",
  },

  // ======================= 4. CARING (5) =======================
  {
    id: "earthquake-prayers",
    chapter: "caring",
    date: "June 8–10, 2026",
    title: "Through the Shaking Ground",
    messages: [
      j("I pray for your safety and fast recovery, ano man ang nakaapekto sayo mentally o physically 🙏🏼 At I really hope na safe ang loved ones mo\nIf you need assistance in ANYTHING, sabihin mo lang sa'kin 'wag kang magalinlangan", { time: "Jun 9, 5:01 PM" }),
      c("eugeneee 🥺🥺🥺\ni’m okayyy, okay lang akoo. okay lang kamii. glory to God 🥹🥹🥹\nthank you nang marami sa prayers. dininig ni Lord ang lahat", { time: "Jun 10, 3:38 PM" }),
      c("huhu... i never thought you’d be this worried! 🥺 reading your messages and letter genuinely touched my heart.", { time: "Jun 10, 11:35 PM" }),
    ],
    remark: "Those were the longest hours of waiting to hear from you. When you finally said “okay lang kamii,” I could breathe again. Thank You, Lord.",
  },
  {
    id: "rest-in-hands",
    chapter: "caring",
    date: "June 17, 2026",
    title: "Rest in Hands That Never Grow Tired",
    messages: [
      j("Yung ears ko hindi na sya ganon kasakit 'pag magagalaw. Feeling ko a few more days, completely heal na sya 🙂 yung sa mga daliri ko naman hindi pa sila magaling pero no problem naman. Malayo sa bituka 😆", { time: "11:10 PM" }),
      c("if pagod na talaga ikaw ngayon, okay na okay lang na bukas mo na replyan yung iba kong messages ha 😆😉👌🏻\nmas better na magpahinga ka muna. baka mapano ka pa jan, hahaha. tsaka don’t forget to rest kay Jesus din. “rest in Hands that never grow tired.” 🥰☝🏻", { time: "11:11 PM" }),
      j("Kapag nasa momentum/flow state ako, matagal bago ako mag take ng breaktime. Hanggang sa makaramdam ng init ng mata 😆", { time: "11:13 PM" }),
    ],
    remark: "I was brushing it off with “malayo sa bituka,” and you gently told me to rest anyway. “Rest in Hands that never grow tired”—I still carry that.",
  },
  {
    id: "restless-nights",
    chapter: "caring",
    date: "August 12, 2026",
    title: "For Restless Nights",
    messages: [
      j("Uhm... Minsan napuputol sya at nagigising ako ng maaga\nMinsan naman may nagbabarenang kapitbahay 😆", { time: "11:21 PM" }),
      c("baka masyado kang maraming gina-ano.. (nakalimutan ko talagog) gina-carry. huwag mo sobrang pagudin sarili mo, gudo.\nuhm... if ever magising ka ulit bigla, pero feeling restless pa rin, mag-pray lang ikaw. 🤗", { time: "11:25 PM" }),
      c("", { time: "11:25 PM", media: { type: "video", src: "assets/media/milk-mocha.mp4", alt: "Milk and Mocha comforting hug GIF" } }),
      c("ayaw ko baya sa mga ganyan, oy. nakakabulabog talaga. nahilik pa ’yong tao, eh 😆", {
        time: "11:26 PM",
        replyTo: { from: "jin", text: "Minsan naman may nagbabarenang kapitbahay 😆" },
      }),
    ],
    remark: "“(Nakalimutan ko talagog) gina-carry.” 😆 Even mid-typo, you were telling me not to carry too much. Thank you for always checking on my sleep.",
  },
  {
    id: "rainy-doble-ingat",
    chapter: "caring",
    date: "August 14, 2026",
    title: "Rainy-Day Doble Ingat",
    messages: [
      j("Opo, Manding ko 🥰 doble ingat at binabagalan ko nalang lakad ko 😁 I make sure na kumpleto din po lahat ng gamit ko pag umaalis 😊\nIkaw din po jan kahit di maulan, doble ingat din 😙", {
        time: "8:11 AM",
        replyTo: { from: "cherry", text: "ingat ikaw always, gudo. kahit maingat na, mag-ingat pa rin" },
      }),
      j("", { time: "8:12 AM", media: { type: "video", src: "assets/media/well-i-love-you.mp4", alt: "Warm affectionate GIF" } }),
      j("Ikaw nalang muna mag alaga ng flowers ko 🌸🚿 kunin ko sya next time 😊 tapos sama kita, ayy 😆", { time: "8:15 AM" }),
      c("ingat ikaw always, gudo! 🤗", { time: "Later" }),
    ],
    remark: "Rainy mornings always remind me of you telling me to slow down and be careful. Doble ingat, always—kahit hindi umuulan. ☔",
  },
  {
    id: "december-check-in",
    chapter: "caring",
    date: "December 7–11, 2026",
    title: "Safe, Smart, Hydrated & Cute",
    messages: [
      j("Seresaaa 🌸✨\nMagandang umaga sa imoha!\nStay safe, cute, at hydrated lagi 🙂", { time: "Dec 7, 10:43 AM" }),
      c("Magandang gabi, Eugene. Ingat ikaw palagi. 🫂", { time: "Dec 10, 8:16 PM" }),
      c("", { time: "Dec 10, 8:16 PM", media: { type: "video", src: "assets/media/church-baby.mp4", alt: "Cute cheerful baby GIF" } }),
      j("Cherryyy\nHappy Friday sa imoha\nIngats din ikaw palagi. Stay safe, smart, at cute 🌸✨", { time: "Dec 11, 10:19 PM" }),
    ],
    remark: "Our little December ritual. Ingat ka palagi, Manding—this Christmas and every season ahead. 🫂",
  },

  // ======================= 5. THOUGHTFUL (4) =======================
  {
    id: "virtual-flowers",
    chapter: "thoughtful",
    date: "May 11, 2026",
    title: "Virtual Flowers at 3 AM",
    messages: [
      c("anyway, do you accept simple gifts tsaka virtual lang din?\nthis is for you, jin 🌷", {
        time: "3:31 AM",
        media: { type: "image", src: "assets/media/virtual-flowers.jpg", alt: "Handmade crimson velvet flower bouquet with ribbon" },
      }),
      c("pero virtual flowers ka lang muna, jin 😆 welcome gift din ’yan ni Lord sa’yo. deserve mo raw ’yan 😆🥰", { time: "3:35 AM" }),
      j("First time 🥺 kaya nanlambot ulit ako 🥰 Maraming salamat sayo at kay Lord for that precious gift 🥺\nPag 'di tinanggap, gawin ko nalang wallpaper Hahahaha", { time: "10:39 PM" }),
    ],
    remark: "Nobody had ever given me flowers at 3 AM before. I joked about making them my wallpaper—but I really did keep this photo close.",
  },
  {
    id: "home-makeover",
    chapter: "thoughtful",
    date: "June 24, 2026",
    title: "Mini Home Makeover Reward",
    messages: [
      j("No worries 🤗 sipag naman talaga nyarn", {
        time: "9:08 AM",
        replyTo: { from: "cherry", text: "halaa 😦 pasensya na, jin, ngayon ko lang nakita 🥺" },
      }),
      j("", { time: "9:08 AM", media: { type: "video", src: "assets/media/scarle-yay.mp4", alt: "Happy celebration GIF" } }),
      j("Congrats pala dahil natapos mo na sa wakas ang iyong mini home makeover 🥳🎉 dahil jan, you deserve some sweet 🧁😊", { time: "9:10 AM" }),
      c("smile mooOore! let the universe see your smile, gudo! i’m pretty sure every living organism that gets to witness it will have a better day! 🍒🌸", { time: "Jun 27" }),
      c("", { time: "Jun 27", media: { type: "video", src: "assets/media/big-smile.mp4", alt: "Big bright smile GIF" } }),
    ],
    remark: "You worked so hard on your mini home makeover, and then turned right around to tell me to smile more. You always give warmth right back.",
  },
  {
    id: "verse-before-leaving",
    chapter: "thoughtful",
    date: "August 23–24, 2026",
    title: "A Verse Before Leaving Home",
    messages: [
      j("Happy SUNDAY ✨\nIto ang verse natin for today. Fresh from my app 😊✌🏼", { time: "Aug 23, 11:52 AM" }),
      c("", { time: "Aug 24, 10:58 AM", media: { type: "video", src: "assets/media/rise-and-shine.mp4", alt: "Sunshine rise and shine GIF" } }),
      c("i’m sorry i wasn’t able to respond kahapon. pero thank you nang marami talaga for this po. 🥹 i hadn’t even gotten to read a single verse bago umalis ng bahay, kaya thank you for sending this, gudo. 💋", {
        time: "Aug 24, 10:59 AM",
        replyTo: { from: "jin", text: "Ito ang verse natin for today. Fresh from my app 😊✌🏼" },
      }),
    ],
    remark: "I just wanted to share our verse for the day. Hearing that it caught you right before you left home made my whole week.",
  },
  {
    id: "pencil-and-bracelet",
    chapter: "thoughtful",
    date: "November 28, 2026",
    title: "The Pencil and the Bracelet",
    messages: [
      c("iniwi, bukas na talaga! 🙏🏻 kinakabahan na ako, to be honest. 😭 but i’m trying to trust the preparation i’ve had kahit ’di talaga perfect, and leave the things beyond my control to God. 🙏🏻\nnga pala... pwede ko ba ipatahal sa’yo itong lapis ko? 😆 dagdag blessings at good luck sana, gudz! 😄🙏🏻", { time: "6:39 PM" }),
      c("", { time: "6:41 PM", media: { type: "video", src: "assets/media/good-boy.mp4", alt: "Playful thumbs up GIF" } }),
      j("Sending my big warm hug 🫂 ❄️✨\nGalingan mo bukas ha 😚 Tulog ikaw maaga para fresh bukas. At remember na, no matter the result, I'm yours", { time: "10:17 PM" }),
      j("Akin na dali 😆 suotin mo na din tong bracelet ko para hindi lang blessing at goodluck 😊", { time: "10:19 PM" }),
    ],
    remark: "You asked me to sharpen your pencil for luck, and I wanted to lend you my bracelet too. No matter the result, I'm always in your corner. ✏️",
  },

  // ======================= 6. FAITH & PRAYERS (4) =======================
  {
    id: "start-with-prayer",
    chapter: "faith",
    date: "May 12, 2026",
    title: "Boses Kalabaw & Morning Prayers",
    messages: [
      c("next time na, jin, para makapag-prepare talaga ako. huwag ka kasi maghamon ng ganitong oras. nagbo-boses kalabaw ako eh", {
        time: "12:47 AM",
        replyTo: { from: "jin", text: "Pero totoo, gusto ko boses mo at I want moreee 😍🌸" },
      }),
      c("", { time: "12:48 AM", media: { type: "video", src: "assets/media/bye-bye.mp4", alt: "Cute wave goodnight GIF" } }),
      c("hi! maayong buntag, jin. start your day with a prayer. ingat today! (⁠☆⁠▽⁠☆⁠)", { time: "8:10 AM" }),
      j("Sige next time 😊 Natawa ako sa boses kalabaw 😆\nSo sweet 🥰 I appreciate ang pagsend mo ng bible verse, thank you so much 🙇🏽‍♂️", { time: "9:05 AM" }),
    ],
    remark: "Midnight laughs about “boses kalabaw,” followed by “start your day with a prayer” the next morning. You changed how my mornings begin.",
  },
  {
    id: "god-is-ahead",
    chapter: "faith",
    date: "June 14, 2026",
    title: "God Is Already Ahead of Us",
    messages: [
      c("no matter what this day brings, God is already ahead of us. we can trust Him with the things we understand and even the things we don’t ☝🏻\ni hope you have a good day today, jin. see you later sa service 😉🤗", { time: "8:31 AM" }),
      c("", { time: "8:37 AM", media: { type: "video", src: "assets/media/seal-hug.mp4", alt: "Cozy seal hug GIF" } }),
      j("Good morning, my Cherry! ❄️✨\nSalamat kaayo for this beautiful message. Duly noted 😊💙 I will learn how to put my trust in the Lord 🙏🏼", {
        time: "10:29 AM",
        replyTo: { from: "cherry", text: "no matter what this day brings, God is already ahead of us..." },
      }),
    ],
    remark: "Every Sunday morning with you felt like a quiet reset. Thank you for teaching me how to trust Him even with the things I don't understand yet.",
  },
  {
    id: "rooting-for-your-faith",
    chapter: "faith",
    date: "June 17, 2026",
    title: "Rooting for Your Faith",
    messages: [
      c("really glad to know that, eugene 🤗\ni’m rooting for you as you go deeper in your faith. let’s keep going, omki? 😉🥰", {
        time: "8:40 PM",
        replyTo: { from: "jin", text: "Not oa, I really think na you're so sweet, lovely..." },
      }),
      c("", { time: "8:41 PM", media: { type: "video", src: "assets/media/sending-hug.mp4", alt: "Sending you a warm hug GIF" } }),
      c("", { time: "8:45 PM", media: { type: "video", src: "assets/media/yay-kawaii.mp4", alt: "Yay kawaii GIF" } }),
      j("Salamat kaayo 🙇🏽‍♂️ Faith is my theme for this year, let's keep going! ✨", { time: "Later" }),
    ],
    remark: "“Let's keep going, omki?” You never pushed or preached—you just rooted for me with the warmest heart.",
  },
  {
    id: "one-step-at-a-time",
    chapter: "faith",
    date: "June 30, 2026",
    title: "One Step at a Time",
    messages: [
      c("woah, really? i’m so hapi to know that, gudo, and i believe He is too! 👧🏻🎀\nyou’re doing very well, and i’m truly grateful and haaAapy to see how Jesus is working in your life. 🌼✨\nlet’s keep seeking Him, omki? but of course.. one step at a time. ⏰🍃 FIGHTING! 🍒🌸", {
        time: "6:00 AM",
        replyTo: { from: "jin", text: "Restful ang aking Sunday today 😊 kain, tulog..." },
      }),
      c("", { time: "6:15 AM", media: { type: "video", src: "assets/media/fighting.mp4", alt: "Fighting encouragement GIF" } }),
      c("parang nagc-crave tuloy ako ng something sweet ngayon 😆🤭", {
        time: "6:20 AM",
        media: { type: "video", src: "assets/media/eating-dessert.mp4", alt: "Eating dessert happily GIF" },
      }),
      j("One step at a time 💯 Salamat kaayo, Manding ko ✨", { time: "Morning" }),
    ],
    remark: "6 AM spiritual encouragement immediately followed by dessert cravings. Never change, Manding. 🍰✨",
  },

  // ======================= 7. EVERYDAY & COZY (4) =======================
  {
    id: "chicken-curry",
    chapter: "everyday",
    date: "May 20, 2026",
    title: "Birthday Chicken Curry",
    messages: [
      j("Halaa. Same tayo, lalo na pag si Mama din nagluto 🤤😋 Favorite mo talaga sya? Kasi ako, aside sa fried foods, favorite ko talaga ang chicken curry. Pinapaluto ko sya kay Mama tuwing birthday ko 😊", {
        time: "10:55 PM",
        replyTo: { from: "cherry", text: "parehong favorites ko 😍 ansasarap!" },
      }),
      j("Ano pang favorite foods mo?\nAyy hala, ang dami ko na palang nachat 🤭", { time: "10:57 PM" }),
      c("", { time: "11:07 PM", media: { type: "video", src: "assets/media/scream-excited.mp4", alt: "Excited happy scream GIF" } }),
    ],
    remark: "We both love it when Mama cooks, and chicken curry is my birthday dish. Someday I really hope we get to share a plate. 🍛",
  },
  {
    id: "sleepy-goodnight",
    chapter: "everyday",
    date: "June 22, 2026",
    title: "Antok Na Me",
    messages: [
      j("Ang pretty at cute pa din ✨😍🤏🏽\nKuhang kuha ulit ah 😆", { time: "12:09 AM" }),
      j("Antok na me.\nGood night, Manding ko. Tulog mahimbing 😚", { time: "12:10 AM" }),
      j("", { time: "12:12 AM", media: { type: "video", src: "assets/media/cat-kiss.mp4", alt: "Cute cat kiss goodnight GIF" } }),
      c("good night, gudo! tulog mahimbing din 🫂", { time: "Next morning" }),
    ],
    remark: "Half asleep at midnight, still sending cat-kiss GIFs just to make sure you got your good night. Tulog mahimbing, Manding ko. 😚",
  },
  {
    id: "tikbalang-wedding",
    chapter: "everyday",
    date: "November 10, 2026",
    title: "Sunny Rain & Tikbalang",
    messages: [
      j("Yep. Respect pa din naman... pero may mga pamahiin talagang hindi ko maiwasang tawanan nalang Hahahaha\nSalamat din, Manding ko, sa iyong presensya. Na-appreciate kita ng sobra 🍒🫂", { time: "Nov 9, 11:22 PM" }),
      c("", { time: "Nov 10, 10:06 PM", media: { type: "video", src: "assets/media/staffy-dog.mp4", alt: "Cute happy dog GIF" } }),
      c("yung ’pag umuulan pero mainit, ibig sabihin may kinakasal na tikbalang ba, gudz? 😆🐴", {
        time: "10:10 PM",
        replyTo: { from: "jin", text: "pero may mga pamahiin talagang hindi ko maiwasang tawanan nalang" },
      }),
      c("iniwi, thank you rin pala for sharing wisdom along the way, yuj jen. sending appreciation right back sa imoha! 🍒❤️", { time: "10:12 PM" }),
    ],
    remark: "Only you can ask about a tikbalang wedding and send the sweetest thank you in the very same minute. 🐴❤️",
  },
  {
    id: "first-call",
    chapter: "everyday",
    date: "November 21, 2026",
    title: "Our First Call After Months",
    messages: [
      j("Magmuni-muni muna ako neto since first time kong makausap ka sa call 😄", { time: "11:38 PM" }),
      c("baka oa ako pakinggan, pero ’di pa rin ako makapaniwala na nangyari ’yon 😆 finally, after ilang months, hahaha. parang nung june ka pa nagyaya sa’kin mag-call eh no", {
        time: "11:39 PM",
        replyTo: { from: "jin", text: "Magmuni-muni muna ako neto since first time kong makausap ka sa call 😄" },
      }),
      j("Hindii oa. Sarap kaya sa ears pakinggan mo boses mo\nNaeexcite nga akong pakinggan yung bisaya eh Hahahaha", { time: "11:40 PM" }),
      c("yizz, for real! i wish for more next time 🥰", { time: "11:45 PM" }),
    ],
    remark: "I couldn't sleep right after—I just sat there smiling. Months of waiting, and hearing your voice and your Bisaya was worth every single day.",
  },

  // ======================= 8. CHEERS & DREAMS (4) =======================
  {
    id: "promotion-peace",
    chapter: "cheers",
    date: "June 2, 2026",
    title: "Congrats at 2:55 AM",
    messages: [
      c("tulog na ’ko, eugene\nthank you dahil finally... soafer happy at peaceful na rin ako ulit : D\nat CONGRATS pala sa promotion mo sa work! soafer deserve mo ’yan, eugene! 🫡 He’s proud of you, and so am i. 🩷✨", { time: "2:55 AM" }),
      c("", { time: "3:00 AM", media: { type: "video", src: "assets/media/mr-bean-sleep.mp4", alt: "Mr Bean falling asleep GIF" } }),
      j("", { time: "9:51 AM", media: { type: "video", src: "assets/media/dudu-shocked.mp4", alt: "Dudu shocked happy reaction GIF" } }),
      j("Maganda umaga! ❄️✨", { time: "9:51 AM" }),
    ],
    remark: "You said you were going to sleep, stayed up to cheer for my promotion, dropped Mr. Bean sleeping, and left me smiling all morning. 🫡",
  },
  {
    id: "app-story",
    chapter: "cheers",
    date: "July 10, 2026",
    title: "The Story Behind the App",
    messages: [
      c("bukod sa hardworking at pogi... talented ka rin. naks naman. ano pa bang tinatago mo, jin, ha 😆😍", { time: "11:18 PM" }),
      c("ano pala ang goal mo for this app, gudoo? nacurious ako, hihi. what’s the story behind this app? paano mo naisip gawin ’to? 🤭🤭😍", {
        time: "11:21 PM",
        replyTo: { from: "jin", text: "Ito palaaa" },
      }),
      c("", { time: "11:21 PM", media: { type: "video", src: "assets/media/marin-curious.mp4", alt: "Excited curious anime GIF" } }),
      j("Mahaba habang story 😊 kwento ko sayo sa sunod", {
        time: "11:35 PM",
        replyTo: { from: "cherry", text: "ano pala ang goal mo for this app, gudoo?" },
      }),
    ],
    remark: "Your genuine curiosity about what I was building meant the world to me. It's a long story—and I'm glad you're part of it now.",
  },
  {
    id: "proud-presentation",
    chapter: "cheers",
    date: "July 29, 2026",
    title: "Facing It Head On",
    messages: [
      c("next question po, please... 🥺🙏🏻 chareng. after ng presentation 🫠😬😶‍🌫️😵‍💫🤧", { time: "10:35 PM" }),
      j("Wow naman, ikaw na nagpresent tapos last pa 😆 pakaswerte nga naman talaga ni Manding ko o’", {
        time: "10:43 PM",
        replyTo: { from: "cherry", text: "next question po, please... 🥺🙏🏻 chareng." },
      }),
      j("Pero I'm vvv proud sayo kasi you did not fade away at hinarap ang challenge head on (kahit no choices 😁) deserve ang pahinga at tulog ng mahimbing 🤗 Praise God ✨", { time: "10:47 PM" }),
      j("", {
        time: "10:51 PM",
        replyTo: { from: "cherry", text: "after ng presentation 🫠😬😶‍🌫️😵‍💫🤧" },
        media: { type: "video", src: "assets/media/dudu-pat.mp4", alt: "Dudu patting Bubu comforting GIF" },
      }),
    ],
    remark: "You went last, survived the panel, and melted right after. I teased you a bit, but I was genuinely so proud of you.",
  },
  {
    id: "the-matrix-secret-install",
    chapter: "cheers",
    date: "September 21, 2026",
    title: "The Secret Matrix Install",
    messages: [
      c("i used my bro’s phone kanina nung in-install ko ’to, then in-uninstall ko rin nung nagising siya 😭 hihimatayin ako sa ganda ng “the matrix” mo... keneleg den aqo kanina sa profile ko HAHAHAHA. nilagay mo na siya already. 🫵🤭", {
        time: "5:15 PM",
        replyTo: { from: "jin", text: "Cheryyy... try mo nga install 'to." },
      }),
      c("i’m happy that i got to be the first person you shared this with, gudo. you remembered what you promised me—and actually did it. padayon! 💋", { time: "5:15 PM" }),
      c("", { time: "5:18 PM", media: { type: "video", src: "assets/media/patpat.mp4", alt: "Proud pat-pat GIF" } }),
      c("let me know, ah, kapag ip-publish mo na siya publicly. i’ll be your number one fan, hehe. 😉🤭🤗", {
        time: "Aug 24",
        media: { type: "video", src: "assets/media/fresh-start.mp4", alt: "Happy celebration GIF" },
      }),
      j("Cherryyy ❄️✨", { time: "10:55 PM" }),
    ],
    remark: "You sneaked onto your brother's phone just to test The Matrix, and got kilig seeing your profile already there. Of course you were first—just like I promised. Padayon, always. 💋",
  },
];

const DICTIONARY = [
  { term: "Manding", meaning: "My favorite name for you—soft, warm, and somehow felt like home the very first time I used it." },
  { term: "Gudo / Gudz", meaning: "Your playful nickname for me that instantly makes any message feel lighter." },
  { term: "Seresa", meaning: "Cherry in Filipino—saved for mornings when I want to make you smile." },
  { term: "Baby Lee", meaning: "Your childhood nickname from when you were tiny. Still suits you, no arguments." },
  { term: "Yuj Jen", meaning: "Eugene with your signature playful twist (often followed by “imnida ~ !!”)." },
  { term: "Omki?", meaning: "Your gentle way of checking in—“okay?” wrapped in warmth and care." },
  { term: "Soafer", meaning: "Never just “super.” Always soafer happy, soafer deserve, soafer peaceful." },
  { term: "Maayong Buntag sa Imoha", meaning: "The Bisaya greeting you lovingly corrected me on in Week 1—now I never get it wrong." },
  { term: "Amping Always", meaning: "Take care always—our quiet promise at the end of rainy days and late nights." },
];

const LETTERS = [
  {
    icon: "🕊️",
    title: "A Letter of Faith",
    date: "June 10, 2026",
    teaser: "Written right after the earthquake—a steady prayer of protection and peace.",
    excerpt: "When I heard the earth shook beneath you — a 7.8 magnitude earthquake, the ground itself trembling — my heart raced across every mile between us. I have thought of you every hour since, and every one of those thoughts has become a prayer. I want you to hold on to this: the same God who set the mountains in their place is holding you in His. Walls may crack and roads may break, but His hands never tremble.",
    jinNote: "I couldn't reach you while the signal was down, so I poured every prayer I had into this letter.",
  },
  {
    icon: "❄️",
    title: "For My Pretty Little Cherry",
    date: "July 2, 2026",
    teaser: "A cozy letter paired with a little guide on how to craft beautiful letters of her own.",
    excerpt: "Hii Baby Lee ko, maayong udto sa imoha ❄️✨ Alam mo ba, isa sa mga napansin ko sa'yo ay 'yung pagiging sobrang malikhain mo. From your sulat-kamay, GIFs 😆, at mga projects, edits, at sa iba pang nagawa mo… nakakabilib ka. Dagdag + points sa beauty mo, kaya lalong ang sarap pisilin ng pisngi mo ☺️🤏🏼",
    jinNote: "Because you're so creative, I wanted to give you both a letter and the little magic behind how to build one.",
  },
  {
    icon: "🌙",
    title: "Under the Same Moon",
    date: "Keepsake Edition",
    teaser: "A quiet promise across the night sky—different cities, same gentle moon overhead.",
    excerpt: "Somewhere tonight the same moon is over you that is over me — quiet, familiar, a little silver on the dark. Distance does what distance does, but it never quite reaches the sky we share. So I put that feeling into words, soft as cherry petals, and I left it here for you.",
    jinNote: "Whenever the miles feel a little too wide, look up—we're still under the same moon.",
  },
  {
    icon: "💗",
    title: "From My Heart to Your Safe Keeping",
    date: "Interactive Card",
    teaser: "Tap-the-heart interactive keepsake made to be opened slowly, one swipe at a time.",
    excerpt: "Unlike before, just thinking about Sunday now reminds me of you and His beautiful words. And I treat this as isa sa mga gifts na natanggap ko sa’yo 💝 Una sa lahat, how are you doing? Like, for real — kumusta ka? A note of gratitude for an unexpected, God-given friendship.",
    jinNote: "Made to be tapped open slowly—just like how you gently opened up my Sundays.",
  },
  {
    icon: "✨",
    title: "Your Words, My Replies",
    date: "Welcome Back",
    teaser: "A thoughtful welcome-back card answering your words with patience and warmth.",
    excerpt: "Your words and messages bring genuine smile to my face and peace to my highly active mind. Every message you leave behind deserves to be answered with care—parang Rebisco: may pasobra, dahil SPECIAL ka!",
    jinNote: "Because even when we get busy, every word you send is worth keeping and answering properly.",
  },
  {
    icon: "🌸",
    title: "Cherry Blossom Letter to My Manding",
    date: "Blossom Keepsake",
    teaser: "Drifting sakura petals, softness, and a nickname that stayed through every season.",
    excerpt: "Twenty-eight drifting cherry petals, soft pink ink, and a quiet little corner made just for my Manding—to remind you that you are always worth the extra detail.",
    jinNote: "The very first blossom-themed keepsake—and the reason this Christmas card has a Cherry Light theme.",
  },
];
