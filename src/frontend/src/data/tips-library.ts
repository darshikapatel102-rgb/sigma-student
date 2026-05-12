import type { Interest } from "@/types";

export type SectionId =
  | "study-hacks"
  | "social-communication"
  | "mindset-attitude"
  | "personal-development";

export interface TipItem {
  id: string;
  title: string;
  body: string;
  section: SectionId;
  category: Interest;
  tags: string[];
  emoji: string;
}

export interface SectionInfo {
  id: SectionId;
  title: string;
  titleHindi: string;
  description: string;
  emoji: string;
  colorClass: string;
  bgClass: string;
}

export const SECTIONS: SectionInfo[] = [
  {
    id: "study-hacks",
    title: "Study Hacks",
    titleHindi: "Padhai ke Tricks",
    description: "Topper banne ke scientific techniques",
    emoji: "🧠",
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
  },
  {
    id: "social-communication",
    title: "Social & Communication",
    titleHindi: "Baatcheet & Dosti",
    description: "Teachers, dost aur leaders se kaise bole",
    emoji: "💬",
    colorClass: "text-secondary",
    bgClass: "bg-secondary/10",
  },
  {
    id: "mindset-attitude",
    title: "Mindset & Attitude",
    titleHindi: "Sigma Soch",
    description: "Average se extraordinary bano",
    emoji: "⚡",
    colorClass: "text-accent-foreground",
    bgClass: "bg-accent/10",
  },
  {
    id: "personal-development",
    title: "Personal Development",
    titleHindi: "Apna Vikash",
    description: "Zindagi mein safal insaan bano",
    emoji: "🚀",
    colorClass: "text-primary",
    bgClass: "bg-primary/5",
  },
];

export const TIPS: TipItem[] = [
  // ─── Study Hacks ───────────────────────────────────────────────────────
  {
    id: "sh-active-recall",
    title: "Active Recall — Padhai ka Superpower",
    body: "Book band karo aur jo padha usse khud se yaad karo. Sirf padhne se memory 20-30% rehti hai, active recall se 70%+. Flashcards banao, ya simple sawal khud se poocho: 'Yeh main apni bhasha mein kaise explain karunga?'",
    section: "study-hacks",
    category: "betterGrades" as Interest,
    tags: ["active recall", "memory", "topper technique"],
    emoji: "🔁",
  },
  {
    id: "sh-spaced-repetition",
    title: "Spaced Repetition — Bhoologe Nahi",
    body: "Ek hi din mein sab mat padho. Day 1 padho, Day 3 repeat karo, Day 7 dobara, Day 21 final. Yeh technique IAS toppers aur medical students use karte hain. Anki app try karo ya khud ek notebook mein dates likhte jao.",
    section: "study-hacks",
    category: "improveMemory" as Interest,
    tags: ["spaced repetition", "revision", "long-term memory"],
    emoji: "📅",
  },
  {
    id: "sh-pomodoro",
    title: "Pomodoro Technique — Focus Machine",
    body: "25 min padho, 5 min ka break lo. 4 rounds ke baad 20-30 min ka bada break. Phone bilkul door rakhna — airplane mode on karo. Ek session mein ek hi subject karo, multiple nahi. Yeh technique tumhari focus 2x kar sakti hai.",
    section: "study-hacks",
    category: "improveFocus" as Interest,
    tags: ["pomodoro", "focus", "productivity"],
    emoji: "🍅",
  },
  {
    id: "sh-notes-3pass",
    title: "3-Pass Notes Method — Toppers ka Secret",
    body: "Pass 1: Class mein main points shorthand mein. Pass 2: Ghar aake gaps fill karo, examples add karo. Pass 3: Sone se pehle 10 min sirf headings padhke recall karo. Yeh method long-term retention 3x kar deta hai.",
    section: "study-hacks",
    category: "betterGrades" as Interest,
    tags: ["notes", "revision", "method"],
    emoji: "📝",
  },
  {
    id: "sh-feynman",
    title: "Feynman Technique — Sabse Simple Method",
    body: "Jo concept nahi samajh aata, usse ek 10 saal ke bache ko samjhane ki koshish karo. Jahaan stuck ho jao, wahaan tumhara gap hai. Wapas padho. Nobel prize winner Richard Feynman yahi karte the.",
    section: "study-hacks",
    category: "betterGrades" as Interest,
    tags: ["feynman", "understanding", "concept clarity"],
    emoji: "🎓",
  },
  {
    id: "sh-memory-palace",
    title: "Memory Palace — Never Forget Again",
    body: "Apne ghar ke rooms mein information mentally 'rakh do'. Exam mein ghar mein 'ghoomte' hue yaad karo. History dates, science formulas, vocabulary — sab ek location se link karo. Mind ka GPS bana do.",
    section: "study-hacks",
    category: "improveMemory" as Interest,
    tags: ["memory palace", "visualization", "advanced"],
    emoji: "🏠",
  },
  {
    id: "sh-timeblock",
    title: "Time Blocking — Din Ko Control Karo",
    body: "Raat ko agli subah ka plan banao. 'Study karna hai' likhne ki jagah 'Math Ch. 5 ke 10 problems' likho. Specific goals achieve hote hain, vague plans nahi. Google Calendar ya paper pe blocks draw karo.",
    section: "study-hacks",
    category: "timeManagement" as Interest,
    tags: ["time blocking", "planning", "goal-setting"],
    emoji: "🗓️",
  },
  {
    id: "sh-exam-stress",
    title: "4-7-8 Breathing — Exam Tension Khatam",
    body: "4 sec mein saans lo, 7 sec roko, 8 sec mein chodho. Exam hall mein jaane se pehle 3 baar karo. Yeh technique cortisol (stress hormone) 60% tak kam kar deti hai. Scientifically proven! Paper milne par bhi 1 baar karo.",
    section: "study-hacks",
    category: "reduceStress" as Interest,
    tags: ["exam", "stress", "breathing"],
    emoji: "🧘",
  },
  {
    id: "sh-cornell-notes",
    title: "Cornell Notes System — Class Mein Smarter",
    body: "Page ko 3 parts mein divide karo: right side wide column (notes), left side narrow (cue words/questions), bottom (summary). Class ke baad cue words likh ke notes se chhupa lo aur test karo. Harvard students yahi use karte hain.",
    section: "study-hacks",
    category: "betterGrades" as Interest,
    tags: ["cornell", "notes", "study system"],
    emoji: "📋",
  },
  {
    id: "sh-sleep-learning",
    title: "Sleep Before Exam — Raat Ko Jagana Band Karo",
    body: "Brain memory consolidate karta hai neend mein. Raat ko ek baar revise karo, phir so jao. 7-8 ghante ki neend lene wale students ALL-nighter karne walo se exams mein better perform karte hain. It's science!",
    section: "study-hacks",
    category: "improveMemory" as Interest,
    tags: ["sleep", "exam prep", "memory"],
    emoji: "😴",
  },

  // ─── Social & Communication ────────────────────────────────────────────
  {
    id: "sc-teacher-talk",
    title: "Teacher se Baat Karna — Dar Mat",
    body: "Doubt hone par: 'Sir/Ma'am, main yeh clearly samajhna chahta hoon...' se shuru karo. Teachers genuine curiosity appreciate karte hain. Class ke baad personally poochho — zyada attention milti hai. Front row mein baitho, naam yaad ho jaata hai.",
    section: "social-communication",
    category: "communicationSkills" as Interest,
    tags: ["teachers", "school", "communication"],
    emoji: "👨‍🏫",
  },
  {
    id: "sc-make-friends",
    title: "Dosti Kaise Banaen — Practical Steps",
    body: "Pehle listen karo, phir bolo. Log unhe pasand karte hain jo unhe sunते hain, jo sabse zyada bolta hai usse nahi. Common interest dhundho: 'Tum kaunsi movies dekhte ho?' Simple question se behtareen dosti shuru hoti hai.",
    section: "social-communication",
    category: "communicationSkills" as Interest,
    tags: ["friendship", "social skills", "listening"],
    emoji: "🤝",
  },
  {
    id: "sc-presentation",
    title: "Class Mein Presentation Dena — Fear Khatam",
    body: "3 baar mirror ke saamne practice karo. 'Um' aur 'Actually' mat bolo — pause lo instead. Audience mein ek friendly chehra dhundho aur usse dekhte hue bolo. Nervous nahi, 'excited' feel karo — physically same feeling hai!",
    section: "social-communication",
    category: "communicationSkills" as Interest,
    tags: ["presentation", "public speaking", "confidence"],
    emoji: "🎤",
  },
  {
    id: "sc-peer-pressure",
    title: "Peer Pressure Handle Karna",
    body: "Jab koi galat kaam ke liye force kare: 'Yeh mera style nahi hai' — this is power, not weakness. Asli dost respect karte hain 'na' ko. Jo 'na' nahi sun sakta, wo real dost nahi hai. Apni values par firm rehna sigma trait hai.",
    section: "social-communication",
    category: "beMoreConfident" as Interest,
    tags: ["peer pressure", "boundaries", "confidence"],
    emoji: "🛡️",
  },
  {
    id: "sc-active-listening",
    title: "Active Listening — Game Changer Skill",
    body: "Jab koi baat kare, phone mat dekho. Aankhon mein dekho, thoda aage jhuko. 'Haan, samjha' ya 'Interesting' bolo. Baad mein unki baat reference karo. Yeh skill tumhe sirf 1 hafte mein popular bana sakti hai.",
    section: "social-communication",
    category: "communicationSkills" as Interest,
    tags: ["listening", "empathy", "social"],
    emoji: "👂",
  },
  {
    id: "sc-group-lead",
    title: "Group Mein Leader Kaise Bano",
    body: "Leader wo nahi jo sabse zyada bolta hai. Leader wo hai jo sunta bhi hai aur logon ko bol deta hai ki unki ideas valuable hain. Group project mein: roles clearly divide karo, deadlines set karo, sabki baaten suno.",
    section: "social-communication",
    category: "leadershipSkills" as Interest,
    tags: ["leadership", "group work", "school"],
    emoji: "⭐",
  },
  {
    id: "sc-body-language",
    title: "Body Language — Bina Bole Impress Karo",
    body: "Seedha khadhe/baithe raho — hunched back weak signal deta hai. Firm handshake, eye contact 70% time, slow aur measured bolo. Yeh 3 changes karo aur dekho log tumhe differently treat karne lagte hain.",
    section: "social-communication",
    category: "beMoreConfident" as Interest,
    tags: ["body language", "confidence", "first impression"],
    emoji: "🧍",
  },
  {
    id: "sc-conflict",
    title: "Dost se Ladai — Mature Handle Karo",
    body: "'Tu galat hai' ki jagah 'Mujhe aisa laga ki...' se bolo. Blame nahi, feelings share karo. Cool hone ke baad baat karo — garam dimag mein kahi baat hamesha buri lagti hai. Maafi maangna weakness nahi, maturity hai.",
    section: "social-communication",
    category: "communicationSkills" as Interest,
    tags: ["conflict", "friendship", "maturity"],
    emoji: "🕊️",
  },

  // ─── Mindset & Attitude ────────────────────────────────────────────────
  {
    id: "ma-sigma-class",
    title: "Class Mein Sigma Attitude — Sahi Balance",
    body: "Na zyada loud, na bilkul chup. Confident body language — seedha baitho, aankhon mein dekho. Sirf tab bolo jab kuch valuable add ho, random comments se avoid karo. Quality over quantity — ek sahi jawab > 10 guesses.",
    section: "mindset-attitude",
    category: "beMoreConfident" as Interest,
    tags: ["sigma", "class attitude", "confidence"],
    emoji: "💎",
  },
  {
    id: "ma-growth-mindset",
    title: "Growth Mindset — Failure Ek Step Hai",
    body: "'Main smart nahi hoon' ki jagah 'Main abhi nahi jaanta, lekin seekh sakta hoon' socho. Marks paper nahi, brain nahi dikhate. Michael Jordan high school team se cut hua tha. Har failure ek data point hai, not final verdict.",
    section: "mindset-attitude",
    category: "beMoreConfident" as Interest,
    tags: ["growth mindset", "failure", "resilience"],
    emoji: "🌱",
  },
  {
    id: "ma-compare-stop",
    title: "Comparison Band Karo — Apna Race Chalao",
    body: "Social media pe toppers ki success mat dekho. Unka page 1 nahi, page 500 dekh rahe ho. Apna 1 mahine pehle wala aur aaj wala compare karo — yahi real progress hai. 'Yesterday's you' hi tumhara competition hai.",
    section: "mindset-attitude",
    category: "beMoreConfident" as Interest,
    tags: ["comparison", "social media", "self-growth"],
    emoji: "🔭",
  },
  {
    id: "ma-accountability",
    title: "Self Accountability — Excuse Band, Action Shuru",
    body: "Jab kuch na ho, pehla sawaal: 'Main is situation mein kya kar sakta tha?' Blame bahaaro ko mat, conditions kabhi perfect nahi honge. Ek action list banao: 3 cheezein jo sirf TUMNSE control hoti hain. Woh karo.",
    section: "mindset-attitude",
    category: "beMoreConfident" as Interest,
    tags: ["accountability", "discipline", "sigma"],
    emoji: "🎯",
  },
  {
    id: "ma-goal-setting",
    title: "Goal Setting — Sirf Sapne Nahi, Plan Bhi",
    body: "SMART goals: Specific (kya exactly), Measurable (kaise pata chalega), Achievable (realistic), Relevant (kyun zaroori), Time-bound (kab tak). 'Marks badhaane hain' goal nahi. '3 mahine mein Maths mein 85+ lane hain' — yeh goal hai.",
    section: "mindset-attitude",
    category: "beMoreConfident" as Interest,
    tags: ["goals", "SMART", "planning"],
    emoji: "📌",
  },
  {
    id: "ma-discipline",
    title: "Discipline > Motivation — Sach Bata Diya",
    body: "Motivation kabhi kabhi aati hai, discipline roz kaam aati hai. Roz ek fixed time par padho — chahe mann ho ya na ho. Pehle 5 min start karo, baaki khud hota hai. Habit loop: cue → routine → reward banao.",
    section: "mindset-attitude",
    category: "improveFocus" as Interest,
    tags: ["discipline", "motivation", "habits"],
    emoji: "🔥",
  },
  {
    id: "ma-uncomfortable",
    title: "Discomfort Zone Mein Rehna Seekho",
    body: "Roz ek uncomfortable kaam karo: class mein sawal poochho jab doubt ho, presentation mein volunteer karo, naye log se baat karo. Yeh discomfort tumhara brain grow kar raha hai. Comfort zone mein growth nahi hoti — kabhi nahi.",
    section: "mindset-attitude",
    category: "beMoreConfident" as Interest,
    tags: ["comfort zone", "growth", "courage"],
    emoji: "💪",
  },
  {
    id: "ma-positivity",
    title: "Gratitude Practice — Mindset Reset",
    body: "Roz raat ko 3 cheezein likhte jao jo aaj achhi huin. Chahe kitni bhi chhoti ho. Brain negativity bias mein rehta hai by default — yeh practice ek counter-balance deti hai. 21 din karo, result khud dekh lena.",
    section: "mindset-attitude",
    category: "reduceStress" as Interest,
    tags: ["gratitude", "positivity", "mental health"],
    emoji: "🌟",
  },

  // ─── Personal Development ──────────────────────────────────────────────
  {
    id: "pd-morning-routine",
    title: "Morning Routine — Sigma Student Ka Din",
    body: "Phone pehle 30 min mat dekho — it wires anxiety. 5 min deep breathing ya meditation, 10 min koi bhi book padhna, aur ek glass paani. Yeh 3 habits milke baaki din productive banaati hain. Sirf 15 min chahiye.",
    section: "personal-development",
    category: "improveFocus" as Interest,
    tags: ["morning routine", "productivity", "habits"],
    emoji: "🌅",
  },
  {
    id: "pd-reading-habit",
    title: "Reading Habit — Sabse Sasta Investment",
    body: "Roz 10 min padhna = 1 book per month = 12 books per year. Class 10 tak agar 50 books padh lo toh 99% peers se alag ho jaaoge. Start karo Bhagat Singh, APJ Abdul Kalam, ya Rich Dad Poor Dad se. Knowledge compound karta hai.",
    section: "personal-development",
    category: "betterGrades" as Interest,
    tags: ["reading", "books", "knowledge"],
    emoji: "📚",
  },
  {
    id: "pd-digital-detox",
    title: "Phone Addiction Khatam Karo — Seriously",
    body: "Average teen 7+ hours phone use karta hai daily. 1 ghanta padhai cut karo, ek Instagram scroll band karo. Phone ko doosre room mein rakh do padhai ke time. Screen time app install karo aur apna sach dekho. Shock hoge.",
    section: "personal-development",
    category: "improveFocus" as Interest,
    tags: ["phone", "focus", "digital detox"],
    emoji: "📵",
  },
  {
    id: "pd-financial-basics",
    title: "Paise Samajhna Sikho — School Nahi Batata",
    body: "Pocket money mein se 10% save karo — habit set hoti hai. Compounding samjho: ₹100 roz save karo, 10 saal mein tumhare paas ₹4+ lakhs hoge (7% returns pe). Warren Buffett ne 11 saal mein investment start kiya tha.",
    section: "personal-development",
    category: "leadershipSkills" as Interest,
    tags: ["finance", "money", "future planning"],
    emoji: "💰",
  },
  {
    id: "pd-decision-making",
    title: "Better Decisions Lena Seekho",
    body: "Bade decision ke liye: ek kagaz pe 2 columns banao — Pro aur Con. Phir poochho: '10 min baad, 10 months baad, 10 years baad — kya lagega?' Emotion mein kiye decisions usually baad mein regret karaate hain.",
    section: "personal-development",
    category: "leadershipSkills" as Interest,
    tags: ["decisions", "thinking", "life skills"],
    emoji: "⚖️",
  },
  {
    id: "pd-health-exercise",
    title: "Exercise — Brain ka Charger",
    body: "20 min walk ya workout ke baad brain 2-3 ghante better focus karta hai — yeh BDNF protein release hota hai. Exam season mein exercise bilkul mat chhodna. Early morning workout karo aur padhai evening mein — combination lethal hai.",
    section: "personal-development",
    category: "improveFocus" as Interest,
    tags: ["exercise", "health", "brain"],
    emoji: "🏃",
  },
  {
    id: "pd-journaling",
    title: "Journaling — Apne Dimag Ka GPS",
    body: "Roz 5 min likhne ki aadat banao: Aaj kya achha hua? Kya badly went? Kal kya better karunga? Yeh practice self-awareness badhati hai — successful logo ka sabse common habit. Koi format zarori nahi, sirf honest raho.",
    section: "personal-development",
    category: "beMoreConfident" as Interest,
    tags: ["journaling", "self-reflection", "clarity"],
    emoji: "📓",
  },
  {
    id: "pd-skill-stack",
    title: "Extra Skills Banao — Differentiate Yourself",
    body: "Sab log padhai karte hain. Kuch log padhai + 1 extra skill karte hain: coding, public speaking, graphic design, photography. 10th ke baad colleges aur companies woh 1 extra skill par decide karte hain. Abhi se shuru karo.",
    section: "personal-development",
    category: "leadershipSkills" as Interest,
    tags: ["skills", "career", "extra-curricular"],
    emoji: "🎨",
  },
];
