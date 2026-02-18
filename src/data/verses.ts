/**
 * All verses aligned with 2 Timothy 2:15 (KJV only). No redundancy; no omissions.
 * "Study to shew thyself approved unto God, a workman that needeth not to be ashamed,
 * rightly dividing the word of truth."
 *
 * Korean: 흠정역 한글성경전서. Replace placeholders from your copy as needed.
 */

export type Verse = {
  ref: string;
  kjv: string;
  korean: string;
};

export type Category = {
  id: string;
  title: string;
  description: string;
  verses: Verse[];
};

export const categories: Category[] = [
  {
    id: "charge",
    title: "The Charge: Study & Rightly Divide",
    description: "Direct charge to study, avoid word-strife, and rightly divide the word of truth.",
    verses: [
      {
        ref: "2 Timothy 2:14",
        kjv: "Of these things put them in remembrance, charging them before the Lord that they strive not about words to no profit, but to the subverting of the hearers.",
        korean: "이것들을 그들에게 기억나게 하여 하나님 앞에서 말다툼하지 말라고 경계하라 이는 무익하여 듣는 자를 패망하게 함이니라.",
      },
      {
        ref: "2 Timothy 2:15",
        kjv: "Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
        korean: "네가 진리의 말씀을 바르게 나누어 자신을 하나님 앞에 인정받은 자로, 부끄러울 것이 없는 일꾼으로 보이라 하고 공부에 힘쓰라.",
      },
      {
        ref: "2 Timothy 2:16",
        kjv: "But shun profane and vain babblings: for they will increase unto more ungodliness.",
        korean: "망령되고 헛된 말을 버리라 이는 경건하지 아니함에 더 나아가나니",
      },
      {
        ref: "2 Timothy 3:15",
        kjv: "And that from a child thou hast known the holy scriptures, which are able to make thee wise unto salvation through faith which is in Christ Jesus.",
        korean: "또 네가 어려서부터 성경을 알았나니 그 성경은 그리스도 예수 안에 있는 믿음으로 말미암아 구원에 이르는 지혜가 있게 하느니라.",
      },
      {
        ref: "2 Timothy 3:16",
        kjv: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness:",
        korean: "모든 성경은 하나님의 감동으로 된 것으로 교훈과 책망과 바르게 함과 의로 교육하기에 유익하니",
      },
      {
        ref: "2 Timothy 3:17",
        kjv: "That the man of God may be perfect, throughly furnished unto all good works.",
        korean: "이는 하나님의 사람으로 온전하게 하며 모든 선한 일을 행하기에 온전히 갖추게 하려 함이라.",
      },
      {
        ref: "1 Timothy 4:13",
        kjv: "Till I come, give attendance to reading, to exhortation, to doctrine.",
        korean: "내가 이를 때까지 읽는 것과 권면과 가르침에 전념하라.",
      },
      {
        ref: "2 Timothy 4:2",
        kjv: "Preach the word; be instant in season, out of season; reprove, rebuke, exhort with all long suffering and doctrine.",
        korean: "말씀을 전파하라 때를 얻든지 못 얻든지 항상 힘쓰라 범사에 오래 참음과 가르침으로 경책하며 경계하며 권하라.",
      },
    ],
  },
  {
    id: "word-of-truth",
    title: "The Word of Truth",
    description: "Scripture as the word of truth and the standard.",
    verses: [
      {
        ref: "John 17:17",
        kjv: "Sanctify them through thy truth: thy word is truth.",
        korean: "그들을 진리로 거룩하게 하옵소서 아버지의 말씀은 진리니이다.",
      },
      {
        ref: "Hebrews 4:12",
        kjv: "For the word of God is quick, and powerful, and sharper than any twoedged sword, piercing even to the dividing asunder of soul and spirit, and of the joints and marrow, and is a discerner of the thoughts and intents of the heart.",
        korean: "하나님의 말씀은 살아 있고 활력이 있어 좌우에 날선 어떤 검보다도 예리하여 혼과 영과 및 관절과 골수를 찔러 흉부까지 꿰뚫고 또 마음의 생각과 뜻을 판단하나니",
      },
      {
        ref: "Psalm 119:43",
        kjv: "And take not the word of truth utterly out of my mouth; for I have hoped in thy judgments.",
        korean: "진리의 말씀이 내 입에서 조금도 떠나지 않게 하소서 내가 주의 판단을 바람이니이다.",
      },
      {
        ref: "Psalm 119:140",
        kjv: "Thy word is very pure: therefore thy servant loveth it.",
        korean: "주의 말씀이 매우 순수하므로 주의 종이 이를 사랑하나이다.",
      },
      {
        ref: "Psalm 119:142",
        kjv: "Thy righteousness is an everlasting righteousness, and thy law is the truth.",
        korean: "주의 의는 영원한 의요 주의 율법은 진리니이다.",
      },
      {
        ref: "Psalm 119:151",
        kjv: "Thou art near, O Lord; and all thy commandments are truth.",
        korean: "주여 주께서 가까우시고 주의 모든 계명은 진리니이다.",
      },
      {
        ref: "Psalm 119:160",
        kjv: "Thy word is true from the beginning: and every one of thy righteous judgments endureth for ever.",
        korean: "주의 말씀의 근본이 참되시고 주의 의로운 모든 판단이 영원하니이다.",
      },
    ],
  },
  {
    id: "treasuring-word",
    title: "Treasuring & Hiding the Word",
    description: "Storing up the word in heart and teaching it diligently.",
    verses: [
      {
        ref: "Deuteronomy 6:6",
        kjv: "And these words, which I command thee this day, shall be in thine heart:",
        korean: "오늘 내가 네게 명령한 이 말씀을 네 마음에 두고",
      },
      {
        ref: "Deuteronomy 6:7",
        kjv: "And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
        korean: "네 자녀에게 부지런히 가르치며 네 집에 앉았을 때에든지 길에 행할 때에든지 누웠을 때에든지 일어날 때에든지 그 말씀을 강론할 것이며",
      },
      {
        ref: "Deuteronomy 11:18",
        kjv: "Therefore shall ye lay up these my words in your heart and in your soul, and bind them for a sign upon your hand, that they may be as frontlets between your eyes.",
        korean: "그러므로 너희는 나의 이 말씀을 너희 마음과 영혼에 두고 너희 손에 매어 기호를 삼으며 너희 미간에 붙여 표를 삼고",
      },
      {
        ref: "Deuteronomy 11:19",
        kjv: "And ye shall teach them your children, speaking of them when thou sittest in thine house, and when thou walkest by the way, when thou liest down, and when thou risest up.",
        korean: "그리고 그것을 너희의 자녀에게 가르치며 네가 집에 앉았을 때에든지 길에 행할 때에든지 네가 누웠을 때에든지 일어날 때에든지 그 말씀을 강론할 것이며",
      },
      {
        ref: "Psalm 119:11",
        kjv: "Thy word have I hid in mine heart, that I might not sin against thee.",
        korean: "내가 주의 말씀을 내 마음에 두었사오니 이는 내가 주께 범죄하지 아니하려 함이니이다.",
      },
      {
        ref: "Proverbs 2:1",
        kjv: "My son, if thou wilt receive my words, and hide my commandments with thee;",
        korean: "내 아들아 네가 만일 나의 말을 받으며 나의 계명을 네게 간직하며",
      },
      {
        ref: "Proverbs 2:2",
        kjv: "So that thou incline thine ear unto wisdom, and apply thine heart to understanding;",
        korean: "네 귀를 기울여 지혜를 들으며 네 마음을 경영하여 명철을 구하며",
      },
      {
        ref: "Proverbs 3:1",
        kjv: "My son, forget not my law; but let thine heart keep my commandments:",
        korean: "내 아들아 나의 법을 잊어버리지 말고 네 마음이 나의 명령을 지키게 하라.",
      },
      {
        ref: "Proverbs 6:20",
        kjv: "My son, keep thy father's commandment, and forsake not the law of thy mother:",
        korean: "내 아들아 네 아비의 명령을 지키고 네 어미의 법을 떠나지 말지어다.",
      },
      {
        ref: "Proverbs 6:21",
        kjv: "Bind them continually upon thine heart, and tie them about thy neck.",
        korean: "그것을 항상 네 마음에 매고 네 목에 걸지어다.",
      },
      {
        ref: "Colossians 3:16",
        kjv: "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.",
        korean: "그리스도의 말씀이 너희 속에 풍성히 거하여 모든 지혜로 서로 가르치며 권면하고 시와 찬송과 신령한 노래로 서로 가르치며 권면하고 너희 마음에 감사함으로 하나님을 찬양하라.",
      },
    ],
  },
  {
    id: "meditation-delight",
    title: "Meditation & Delight in the Word",
    description: "Meditating on and delighting in the law and testimonies.",
    verses: [
      {
        ref: "Psalm 1:2",
        kjv: "But his delight is in the law of the LORD; and in his law doth he meditate day and night.",
        korean: "오직 그 즐거움이 여호와의 율법에 있으며 그 율법을 주야로 묵상하는도다.",
      },
      {
        ref: "Joshua 1:8",
        kjv: "This book of the law shall not depart out of thy mouth; but thou shalt meditate therein day and night, that thou mayest observe to do according to all that is written therein: for then thou shalt make thy way prosperous, and then thou shalt have good success.",
        korean: "이 율법책이 네 입에서 떠나지 말게 하며 주야로 그것을 묵상하여 그 가운데 기록한 대로 다 지켜 행하라 그리하면 네 길이 평탄하게 될 것이며 네가 형통하리라.",
      },
      {
        ref: "Psalm 119:15",
        kjv: "I will meditate in thy precepts, and have respect unto thy ways.",
        korean: "내가 주의 법도들을 묵상하며 주의 도에 주의하며",
      },
      {
        ref: "Psalm 119:23",
        kjv: "Princes also did sit and speak against me: but thy servant did meditate in thy statutes.",
        korean: "방백들도 나를 대하여 말하나 주의 종은 주의 율례들을 묵상하나이다.",
      },
      {
        ref: "Psalm 119:24",
        kjv: "Thy testimonies also are my delight and my counselors.",
        korean: "주의 증거가 나의 즐거움이요 나의 의논자가 되었나이다.",
      },
      {
        ref: "Psalm 119:48",
        kjv: "My hands also will I lift up unto thy commandments, which I have loved; and I will meditate in thy statutes.",
        korean: "또 나의 사랑하는 주의 계명에 내 손을 들고 주의 율례들을 묵상하리이다.",
      },
      {
        ref: "Psalm 119:97",
        kjv: "O how love I thy law! it is my meditation all the day.",
        korean: "내가 주의 법을 어찌 그리 사랑하는지요 내가 그것을 종일 묵상하나이다.",
      },
      {
        ref: "Psalm 119:99",
        kjv: "I have more understanding than all my teachers: for thy testimonies are my meditation.",
        korean: "주의 증거가 나의 묵상이 되므로 내가 나의 모든 스승보다 지혜로우며",
      },
      {
        ref: "Psalm 119:148",
        kjv: "Mine eyes prevent the night watches, that I might meditate in thy word.",
        korean: "내 눈이 밤 경점 전에 깨어 주의 말씀을 묵상하나이다.",
      },
      {
        ref: "Psalm 119:162",
        kjv: "I rejoice at thy word, as one that findeth great spoil.",
        korean: "주의 말씀을 인하여 내가 기쁨으로 기뻐하기를 큰 재물을 얻은 자 같이 하였나이다.",
      },
    ],
  },
  {
    id: "learning-understanding",
    title: "Learning, Understanding & Being Taught",
    description: "Scripture gives light, understanding, and wisdom.",
    verses: [
      {
        ref: "Psalm 19:7",
        kjv: "The law of the Lord is perfect, converting the soul: the testimony of the Lord is sure, making wise the simple.",
        korean: "여호와의 율법은 완전하여 영혼을 소성시키며 여호와의 증거는 확실하여 우둔한 자로 지혜롭게 하며",
      },
      {
        ref: "Psalm 19:8",
        kjv: "The statutes of the Lord are right, rejoicing the heart: the commandment of the Lord is pure, enlightening the eyes.",
        korean: "여호와의 교훈은 정직하여 마음을 기쁘게 하고 여호와의 계명은 순결하여 눈을 밝히도다.",
      },
      {
        ref: "Psalm 19:9",
        kjv: "The fear of the Lord is clean, enduring for ever: the judgments of the Lord are true and righteous altogether.",
        korean: "여호와를 경외하는 도는 정결하여 영원까지 이르고 여호와의 법칙은 진실하여 다 의로우니",
      },
      {
        ref: "Psalm 19:10",
        kjv: "More to be desired are they than gold, yea, than much fine gold: sweeter also than honey and the honeycomb.",
        korean: "금 곧 많은 순금보다 사모할 것이며 꿀과 송이꿀보다 달하도다.",
      },
      {
        ref: "Psalm 19:11",
        kjv: "Moreover by them is thy servant warned: and in keeping of them there is great reward.",
        korean: "또 주의 종이 이를로 경성하며 이를 지키면 상이 크니이다.",
      },
      {
        ref: "Psalm 119:18",
        kjv: "Open thou mine eyes, that I may behold wondrous things out of thy law.",
        korean: "나의 눈을 열어서 주의 율법의 기이한 것을 보게 하소서.",
      },
      {
        ref: "Psalm 119:27",
        kjv: "Make me to understand the way of thy precepts: so shall I talk of thy wondrous works.",
        korean: "주의 법도의 도리를 내게 깨닫게 하소서 그리하면 내가 주의 기이한 사적을 묵상하리이다.",
      },
      {
        ref: "Psalm 119:33",
        kjv: "Teach me, O Lord, the way of thy statutes; and I shall keep it unto the end.",
        korean: "여호와여 주의 율례의 도를 내게 가르치소서 내가 끝까지 지키리이다.",
      },
      {
        ref: "Psalm 119:34",
        kjv: "Give me understanding, and I shall keep thy law; yea, I shall observe it with my whole heart.",
        korean: "나로 깨닫게 하소서 그리하면 내가 주의 법을 지키고 전심으로 준행하리이다.",
      },
      {
        ref: "Psalm 119:66",
        kjv: "Teach me good judgment and knowledge: for I have believed thy commandments.",
        korean: "내가 주의 계명을 믿었사오니 선한 재판과 지식을 내게 가르치소서.",
      },
      {
        ref: "Psalm 119:98",
        kjv: "Thou through thy commandments hast made me wiser than mine enemies: for they are ever with me.",
        korean: "주의 계명이 나로 나의 원수보다 지혜롭게 하심이니 이는 주의 계명이 항상 나와 함께 함이니이다.",
      },
      {
        ref: "Psalm 119:100",
        kjv: "I understand more than the ancients, because I keep thy precepts.",
        korean: "내가 주의 법도를 지키므로 나의 스승보다 나은 것이니이다.",
      },
      {
        ref: "Psalm 119:104",
        kjv: "Through thy precepts I get understanding: therefore I hate every false way.",
        korean: "주의 법도로 말미암아 내가 총명하므로 모든 거짓한 길을 미워하나이다.",
      },
      {
        ref: "Psalm 119:125",
        kjv: "I am thy servant; give me understanding, that I may know thy testimonies.",
        korean: "나는 주의 종이오니 나로 깨닫게 하사 주의 증거를 알게 하소서.",
      },
      {
        ref: "Psalm 119:130",
        kjv: "The entrance of thy words giveth light; it giveth understanding unto the simple.",
        korean: "주의 말씀의 도입이 빛을 비취어 우둔한 자로 깨닫게 하나이다.",
      },
      {
        ref: "Psalm 119:169",
        kjv: "Let my cry come near before thee, O Lord: give me understanding according to thy word.",
        korean: "여호와여 나의 부르짖음이 주의 앞에 나아가게 하시고 주의 말씀대로 나로 깨닫게 하소서.",
      },
      {
        ref: "Proverbs 6:22",
        kjv: "When thou goest, it shall lead thee; when thou sleepest, it shall keep thee; and when thou awakest, it shall talk with thee.",
        korean: "네가 다닐 때에 그것이 너를 인도하고 네가 잘 때에 너를 보호하며 네가 깰 때에 너와 담화하리라.",
      },
      {
        ref: "Proverbs 6:23",
        kjv: "For the commandment is a lamp; and the law is light; and reproofs of instruction are the way of life:",
        korean: "대저 명령은 등이요 법은 빛이요 훈계의 책망은 곧 생명의 길이니라.",
      },
      {
        ref: "Isaiah 28:10",
        kjv: "For precept must be upon precept, precept upon precept; line upon line, line upon line; here a little, and there a little:",
        korean: "그가 말하기를 명령 위에 명령, 명령 위에 명령, 줄 위에 줄, 줄 위에 줄, 여기 조금, 저기 조금 하리라 하셨으니",
      },
    ],
  },
  {
    id: "not-ashamed",
    title: "Not Ashamed / Approved Workman",
    description: "Keeping the word and having respect to commandments so as not to be ashamed.",
    verses: [
      {
        ref: "Psalm 119:6",
        kjv: "Then shall I not be ashamed, when I have respect unto all thy commandments.",
        korean: "내가 주의 모든 계명을 주의할 때에는 부끄럽지 아니하리이다.",
      },
      {
        ref: "Psalm 119:46",
        kjv: "I will speak of thy testimonies also before kings, and will not be ashamed.",
        korean: "내가 또 왕들 앞에서 주의 증거를 말하고 부끄럽지 아니하겠사오며",
      },
      {
        ref: "Psalm 119:80",
        kjv: "Let my heart be sound in thy statutes; that I be not ashamed.",
        korean: "주께서 나로 주의 율례에 완전한 마음을 가지게 하사 나로 부끄럽지 않게 하소서.",
      },
      {
        ref: "Psalm 119:116",
        kjv: "Uphold me according unto thy word, that I may live: and let me not be ashamed of my hope.",
        korean: "주의 말씀대로 나를 붙드소서 그리하면 내가 살겠고 나의 소망으로 부끄럽지 않게 하소서.",
      },
    ],
  },
  {
    id: "scripture-light",
    title: "Scripture as Lamp & Light",
    description: "The word as lamp, light, and way of life.",
    verses: [
      {
        ref: "Psalm 119:105",
        kjv: "Thy word is a lamp unto my feet, and a light unto my path.",
        korean: "주의 말씀은 내 발에 등이요 내 길에 빛이니이다.",
      },
      {
        ref: "Psalm 119:89",
        kjv: "For ever, O Lord, thy word is settled in heaven.",
        korean: "여호와여 주의 말씀이 영원히 하늘에 굳게 섰사오며",
      },
      {
        ref: "Psalm 119:92",
        kjv: "Unless thy law had been my delights, I should then have perished in mine affliction.",
        korean: "주의 율법이 나의 즐거움이 되지 아니하였더면 내가 나의 고난 중에 멸망하였으리이다.",
      },
      {
        ref: "Psalm 119:133",
        kjv: "Order my steps in thy word: and let not any iniquity have dominion over me.",
        korean: "주의 말씀대로 나의 걸음을 정하시고 어떤 죄악이든지 나를 주장하지 못하게 하소서.",
      },
      {
        ref: "2 Peter 1:19",
        kjv: "We have also a more sure word of prophecy; whereunto ye do well that ye take heed, as unto a light that shineth in a dark place, until the day dawn, and the day star arise in your hearts:",
        korean: "또 우리에게 더 확실한 예언이 있으니 곧 예언의 말씀이라 밝은 곳에 있는 등불과 같으니 그 날이 새어 샛별이 너희 마음에 떠오르기까지 너희가 이 예언의 말씀에 주의하는 것이 가하니라.",
      },
      {
        ref: "2 Peter 1:20",
        kjv: "Knowing this first, that no prophecy of the scripture is of any private interpretation.",
        korean: "먼저 이것을 알지니 성경의 모든 예언은 사사로이 풀 것이 아니니",
      },
      {
        ref: "2 Peter 1:21",
        kjv: "For the prophecy came not in old time by the will of man: but holy men of God spake as they were moved by the Holy Ghost.",
        korean: "예언은 언제든지 사람의 뜻으로 낸 것이 아니요 오직 성령의 감동하심을 받은 사람들이 하나님께 받아 말한 것임이니라.",
      },
    ],
  },
  {
    id: "searching-receiving",
    title: "Searching & Receiving the Word",
    description: "Diligently searching Scripture and receiving the word with readiness.",
    verses: [
      {
        ref: "Acts 17:11",
        kjv: "These were more noble than those in Thessalonica, in that they received the word with all readiness of mind, and searched the scriptures daily, whether those things were so.",
        korean: "저희가 베뢰아 사람은 데살로니가에 있는 자보다 더 신사적이어서 간절한 마음으로 말씀을 받고 이것이 그런가 하여 날마다 성경을 상고하므로",
      },
      {
        ref: "John 5:39",
        kjv: "Search the scriptures; for in them ye think ye have eternal life: and they are they which testify of me.",
        korean: "너희가 성경에서 영생을 얻는 줄 생각하고 성경을 상고하거니와 이 성경이 곧 내게 대하여 증거하는 것이니라.",
      },
      {
        ref: "John 8:31",
        kjv: "Then said Jesus to those Jews which believed on him, If ye continue in my word, then are ye my disciples indeed;",
        korean: "그러므로 예수께서 자기를 믿은 유대인들에게 이르시되 너희가 내 말에 거하면 참으로 내 제자가 되고",
      },
      {
        ref: "John 8:32",
        kjv: "And ye shall know the truth, and the truth shall make you free.",
        korean: "진리를 알지니 진리가 너희를 자유롭게 하리라.",
      },
      {
        ref: "1 Peter 2:2",
        kjv: "As newborn babes, desire the sincere milk of the word, that ye may grow thereby:",
        korean: "갓난 아이들처럼 순전한 신령한 젖을 사모하라 이는 그로 말미암아 너희로 구원에 이르도록 자라게 하려 함이라.",
      },
      {
        ref: "James 1:21",
        kjv: "Wherefore lay apart all filthiness and superfluity of naughtiness, and receive with meekness the engrafted word, which is able to save your souls.",
        korean: "그러므로 모든 더러운 것과 넘치는 악을 내어 버리고 너희 영혼을 구원할 능력이 있는 말씀을 온유함으로 받으라.",
      },
      {
        ref: "James 1:22",
        kjv: "But be ye doers of the word, and not hearers only, deceiving your own selves.",
        korean: "너희는 말씀을 행하는 자가 되고 듣기만 하여 자신을 속이는 자가 되지 말라.",
      },
      {
        ref: "James 1:25",
        kjv: "But whoso looketh into the perfect law of liberty, and continueth therein, he being not a forgetful hearer, but a doer of the work, this man shall be blessed in his deed.",
        korean: "자유의 온전한 율법을 들여다 보고 있는 자는 듣고 잊어버리는 자가 아니요 실행하는 자니 이 사람이 그 행한 일에 복을 받으리라.",
      },
      {
        ref: "Luke 11:28",
        kjv: "But he said, Yea rather, blessed are they that hear the word of God, and keep it.",
        korean: "예수께서 이르시되 그렇지 아니하다 도리어 하나님의 말씀을 듣고 지키는 자가 복이 있느니라 하시니라.",
      },
      {
        ref: "1 Thessalonians 2:13",
        kjv: "For this cause also thank we God without ceasing, because, when ye received the word of God which ye heard of us, ye received it not as the word of men, but as it is in truth, the word of God, which effectually worketh also in you that believe.",
        korean: "이러므로 우리가 하나님께 쉬지 않고 감사함은 너희가 우리에게 들은 바 하나님의 말씀을 받을 때에 사람의 말로 받지 아니하고 하나님의 말씀으로 받음이니 진실로 그러하여 믿는 너희 속에 역사하시느니라.",
      },
      {
        ref: "Proverbs 2:3",
        kjv: "Yea, if thou criest after knowledge, and liftest up thy voice for understanding;",
        korean: "네가 만일 명철을 부르짖으며 명철을 얻으려고 네 소리를 높이며",
      },
      {
        ref: "Proverbs 2:4",
        kjv: "If thou seekest her as silver, and searchest for her as for hid treasures;",
        korean: "은을 구하듯이 구하고 감추인 보배를 찾듯이 그를 찾으면",
      },
      {
        ref: "Proverbs 2:5",
        kjv: "Then shalt thou understand the fear of the LORD, and find the knowledge of God.",
        korean: "네가 여호와 경외하기를 깨달고 하나님을 아는 것을 찾아내리라.",
      },
      {
        ref: "Isaiah 34:16",
        kjv: "Seek ye out of the book of the LORD, and read: no one of these shall fail, none shall want her mate: for my mouth it hath commanded, and his spirit it hath gathered them.",
        korean: "너희는 여호와의 책을 찾아 읽어 보라 이것들 중에 하나도 빠진 것이 없겠고 하나도 그 짝이 없겠으니 이는 나의 입이 명하였고 그의 영이 그것들을 모았음이라.",
      },
    ],
  },
  {
    id: "living-by-word",
    title: "Living by the Word",
    description: "Man lives by every word of God; Scripture quickens and gives hope.",
    verses: [
      {
        ref: "Deuteronomy 8:3",
        kjv: "And he humbled thee, and suffered thee to hunger, and fed thee with manna, which thou knewest not, neither did thy fathers know; that he might make thee know that man doth not live by bread only, but by every word that proceedeth out of the mouth of the LORD doth man live.",
        korean: "그가 너를 낮추시며 너로 주리게 하시며 또 네가 알지 못하던 만나로 네게 먹이신 것은 사람이 떡으로만 살 것이 아니요 여호와의 입으로부터 나오는 모든 말씀으로 살 것을 네가 알게 하려 하심이니라.",
      },
      {
        ref: "Matthew 4:4",
        kjv: "But he answered and said, It is written, Man shall not live by bread alone, but by every word that proceedeth out of the mouth of God.",
        korean: "예수께서 대답하여 이르시되 기록되었으되 사람이 떡으로만 살 것이 아니요 하나님의 입으로부터 나오는 모든 말씀으로 살 것이라 하였느니라 하시니",
      },
      {
        ref: "Psalm 119:17",
        kjv: "Deal bountifully with thy servant, that I may live, and keep thy word.",
        korean: "주의 종에게 은혜를 베푸사 나로 살게 하시고 주의 말씀을 지키게 하소서.",
      },
      {
        ref: "Psalm 119:25",
        kjv: "My soul cleaveth unto the dust: quicken thou me according to thy word.",
        korean: "내 영혼이 진토에 붙었사오니 주의 말씀대로 나를 소성하소서.",
      },
      {
        ref: "Psalm 119:50",
        kjv: "This is my comfort in my affliction: for thy word hath quickened me.",
        korean: "고난 중에 있는 나의 위로는 이것이니 곧 주의 말씀이 나를 소성하였음이니이다.",
      },
      {
        ref: "Psalm 119:93",
        kjv: "I will never forget thy precepts: for with them thou hast quickened me.",
        korean: "내가 주의 법도를 영원히 잊지 아니하리니 주께서 이것으로 나를 소성심이니이다.",
      },
      {
        ref: "Psalm 119:107",
        kjv: "I am afflicted very much: quicken me, O Lord, according unto thy word.",
        korean: "내가 심히 고난을 당하였사오니 여호와여 주의 말씀대로 나를 소성하소서.",
      },
      {
        ref: "Romans 15:4",
        kjv: "For whatsoever things were written aforetime were written for our learning, that we through patience and comfort of the scriptures might have hope.",
        korean: "무릇 전에 기록한 바는 우리의 교훈을 위하여 기록한 것이니 우리로 하여금 인내와 및 성경의 위로로 소망을 가지게 함이니라.",
      },
    ],
  },
  {
    id: "word-sword-read-keep",
    title: "Word as Sword; Read & Keep",
    description: "Word of God as spiritual sword; blessing of reading and keeping.",
    verses: [
      {
        ref: "Ephesians 6:17",
        kjv: "And take the helmet of salvation, and the sword of the Spirit, which is the word of God:",
        korean: "구원의 투구와 성령의 검 곧 하나님의 말씀을 가지라.",
      },
      {
        ref: "Revelation 1:3",
        kjv: "Blessed is he that readeth, and they that hear the words of this prophecy, and keep those things which are written therein: for the time is at hand.",
        korean: "이 예언의 말씀을 읽는 자와 듣는 자들과 그 가운데 기록한 것을 지키는 자들이 복이 있나니 때가 가까움이라.",
      },
    ],
  },
  {
    id: "psalm119-more",
    title: "Psalm 119: More on the Word",
    description: "Additional verses from Psalm 119 on loving, keeping, and speaking the word.",
    verses: [
      {
        ref: "Psalm 119:1",
        kjv: "Blessed are the undefiled in the way, who walk in the law of the Lord.",
        korean: "행위가 완전하여 여호와의 율법으로 행하는 자들이 복이 있음이여.",
      },
      {
        ref: "Psalm 119:2",
        kjv: "Blessed are they that keep his testimonies, and that seek him with the whole heart.",
        korean: "주의 증거를 지키고 전심으로 그를 구하는 자들이 복이 있음이여.",
      },
      {
        ref: "Psalm 119:9",
        kjv: "Wherewithal shall a young man cleanse his way? by taking heed thereto according to thy word.",
        korean: "청년이 무엇으로 그 행실을 깨끗하게 하리이까 주의 말씀만 지킬 따름이니이다.",
      },
      {
        ref: "Psalm 119:16",
        kjv: "I will delight myself in thy statutes: I will not forget thy word.",
        korean: "내가 주의 율례들을 즐기며 주의 말씀을 잊지 아니하리이다.",
      },
      {
        ref: "Psalm 119:72",
        kjv: "The law of thy mouth is better unto me than thousands of gold and silver.",
        korean: "주의 입의 율법이 내게는 천천의 금은보다 승하도다.",
      },
      {
        ref: "Psalm 119:103",
        kjv: "How sweet are thy words unto my taste! yea, sweeter than honey to my mouth!",
        korean: "주의 말씀의 맛이 내게 어찌 그리 단지요 내 입에 꿀보다 더하니이다.",
      },
      {
        ref: "Psalm 119:111",
        kjv: "Thy testimonies have I taken as an heritage for ever: for they are the rejoicing of my heart.",
        korean: "주의 증거로 내가 영원히 기업을 삼았사오니 이는 내 마음의 즐거움이 됨이니이다.",
      },
      {
        ref: "Psalm 119:171",
        kjv: "My lips shall utter praise, when thou hast taught me thy statutes.",
        korean: "주의 율례를 나에게 가르치시면 나의 입술이 찬송을 발하리이다.",
      },
      {
        ref: "Psalm 119:172",
        kjv: "My tongue shall speak of thy word: for all thy commandments are righteousness.",
        korean: "주의 말씀을 나의 혀가 선포하리니 이는 주의 모든 계명이 의로움이라.",
      },
    ],
  },
];
