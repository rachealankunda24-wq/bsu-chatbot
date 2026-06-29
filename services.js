// Ball State University — Campus Services Knowledge Base
// Update this file to add, remove, or edit services.

const BSU_SERVICES = [
  {
    id: "financial-aid",
    name: "Financial Aid Office",
    category: "finance",
    description: "Scholarships, FAFSA processing, student loans, grants, and tuition payment plans.",
    location: "Lucina Hall, Room 245",
    hours: "Mon–Fri 8:00 AM – 5:00 PM",
    phone: "(765) 285-5600",
    email: "finaid@bsu.edu",
    url: "https://www.bsu.edu/financialaid",
    keywords: ["financial aid","fafsa","scholarship","grant","loan","tuition","payment","money","fee","bill","cost","afford","fund","award"]
  },
  {
    id: "registrar",
    name: "Office of the Registrar",
    category: "academics",
    description: "Official transcripts, enrollment verification, graduation clearance, grade changes, and course withdrawal.",
    location: "Lucina Hall, Room 101",
    hours: "Mon–Fri 8:00 AM – 5:00 PM",
    phone: "(765) 285-1722",
    email: "registrar@bsu.edu",
    url: "https://www.bsu.edu/registrar",
    keywords: ["registrar","transcript","enrollment","verify","graduation","graduate","grade","withdraw","drop","add","official record","certificate","degree audit"]
  },
  {
    id: "advising",
    name: "Academic Advising Center",
    category: "academics",
    description: "Course planning, degree audits, major selection, transfer credit evaluation, and academic success strategies.",
    location: "Studebaker East 100",
    hours: "Mon–Fri 8:00 AM – 5:00 PM",
    phone: "(765) 285-1024",
    email: "advising@bsu.edu",
    url: "https://www.bsu.edu/academics/advisingcenter",
    keywords: ["advising","advisor","classes","schedule","major","degree","credits","plan","transfer","course selection","academic","college","program"]
  },
  {
    id: "library",
    name: "Bracken Library",
    category: "academics",
    description: "Books, journals, research databases, study rooms, printing, interlibrary loan, and research consultations.",
    location: "2000 W University Ave (Central Campus)",
    hours: "Mon–Thu 7:30 AM – 11:00 PM  |  Fri 7:30 AM – 6:00 PM  |  Sat–Sun 10:00 AM – 8:00 PM",
    phone: "(765) 285-5278",
    email: "askalibrarian@bsu.edu",
    url: "https://www.bsu.edu/library",
    keywords: ["library","bracken","book","research","study room","database","print","printing","journal","article","resource","borrow","interlibrary","citation","reference","quiet","study"]
  },
  {
    id: "health",
    name: "Ball State Health Center",
    category: "health",
    description: "Primary care, immunizations, lab services, women's health, allergy shots, and prescription services.",
    location: "Health Center (near Lucina Hall)",
    hours: "Mon–Fri 8:00 AM – 5:00 PM (Nurse line available after hours)",
    phone: "(765) 285-8431",
    email: "healthcenter@bsu.edu",
    url: "https://www.bsu.edu/campuslife/healthcenter",
    keywords: ["health","doctor","sick","clinic","nurse","medical","appointment","prescription","immunization","vaccine","flu","allergy","lab","exam","illness","injury"]
  },
  {
    id: "counseling",
    name: "Counseling & Psychological Services (CAPS)",
    category: "health",
    description: "Individual therapy, group counseling, mental health crisis support, and wellness workshops.",
    location: "Lucina Hall, Room 320",
    hours: "Mon–Fri 8:00 AM – 5:00 PM  |  Crisis line available 24/7",
    phone: "(765) 285-1736",
    email: "caps@bsu.edu",
    url: "https://www.bsu.edu/campuslife/healthcenter/counselingcenter",
    keywords: ["counseling","mental health","therapy","therapist","anxiety","depression","stress","crisis","psychological","emotional","wellbeing","burnout","caps","support","talk","feelings","struggling","overwhelmed"]
  },
  {
    id: "it-help",
    name: "IT Help Desk",
    category: "tech",
    description: "Wi-Fi troubleshooting, password resets, Canvas LMS support, Microsoft 365, software installs, and device help.",
    location: "Robert Bell Building, Room 105",
    hours: "Mon–Fri 8:00 AM – 9:00 PM  |  Sat–Sun 10:00 AM – 6:00 PM",
    phone: "(765) 285-1517",
    email: "help@bsu.edu",
    url: "https://www.bsu.edu/about/administrativeoffices/its",
    keywords: ["it","tech","computer","wifi","wi-fi","internet","password","login","email","software","laptop","canvas","lms","network","print","microsoft","office 365","vpn","account","blackboard","moodle","device","hardware","reset","access","broken","slow"]
  },
  {
    id: "career",
    name: "Career Center",
    category: "campus",
    description: "Resume reviews, mock interviews, job and internship postings, career fairs, and employer networking events.",
    location: "Lucina Hall, Room 220",
    hours: "Mon–Fri 8:00 AM – 5:00 PM",
    phone: "(765) 285-1522",
    email: "careers@bsu.edu",
    url: "https://www.bsu.edu/campuslife/careercenter",
    keywords: ["career","job","internship","resume","cv","interview","hire","employer","work","employment","fair","networking","linkedin","recruiting","apply","occupation","profession","graduate school"]
  },
  {
    id: "housing",
    name: "Housing & Residence Life",
    category: "campus",
    description: "Dormitory assignments, room change requests, residence contracts, and residential programming.",
    location: "Lucina Hall, Room 120",
    hours: "Mon–Fri 8:00 AM – 5:00 PM",
    phone: "(765) 285-1232",
    email: "housing@bsu.edu",
    url: "https://www.bsu.edu/campuslife/housingresidence",
    keywords: ["housing","dorm","dormitory","residence hall","room","roommate","live","apartment","hall","contract","move in","move out","suitemate","on campus","residential"]
  },
  {
    id: "dining",
    name: "Ball State Dining Services",
    category: "campus",
    description: "Dining hall hours, meal plans, restaurant locations across campus, and special dietary accommodations.",
    location: "Various locations — main dining at Woodworth Complex",
    hours: "Woodworth: Mon–Fri 7:00 AM – 9:00 PM  |  Sat–Sun 9:00 AM – 8:00 PM",
    phone: "(765) 285-1481",
    email: "dining@bsu.edu",
    url: "https://www.bsu.edu/campuslife/dining",
    keywords: ["dining","food","eat","meal","meal plan","cafeteria","restaurant","cafe","menu","hungry","breakfast","lunch","dinner","snack","allergy","dietary","vegan","gluten","kosher","halal","woodworth"]
  },
  {
    id: "student-activities",
    name: "Student Life & Programs",
    category: "campus",
    description: "Student organizations, club sports, events calendar, leadership programs, and Greek life.",
    location: "Student Center, Room 101",
    hours: "Mon–Fri 8:00 AM – 5:00 PM",
    phone: "(765) 285-2621",
    email: "studentactivities@bsu.edu",
    url: "https://www.bsu.edu/campuslife/studentlife",
    keywords: ["club","organization","event","activity","greek","sorority","fraternity","sports","intramural","social","join","volunteer","leadership","involvement","community","fun","recreation","student union"]
  },
  {
    id: "disability",
    name: "Disability Services",
    category: "academics",
    description: "Academic accommodations, extended test time, note-taking support, accessible materials, and assistive technology.",
    location: "Lucina Hall, Room 218",
    hours: "Mon–Fri 8:00 AM – 5:00 PM",
    phone: "(765) 285-5293",
    email: "disabilityservices@bsu.edu",
    url: "https://www.bsu.edu/campuslife/disability-services",
    keywords: ["disability","accessible","accommodation","test time","extended","note taking","blind","deaf","wheelchair","adhd","learning disability","504","special","assistive","screen reader"]
  },
  {
    id: "international",
    name: "International Student Services",
    category: "campus",
    description: "F-1/J-1 visa support, immigration advising, OPT/CPT authorization, international student orientation, and study abroad programs.",
    location: "Lucina Hall, Room 320",
    hours: "Mon–Fri 8:00 AM – 5:00 PM",
    phone: "(765) 285-5422",
    email: "iss@bsu.edu",
    url: "https://www.bsu.edu/campuslife/internationalstudentservices",
    keywords: ["international","visa","f-1","f1","j-1","j1","immigration","opt","cpt","work authorization","study abroad","abroad","foreign","passport","i-20","ds-2019","sevis","global","exchange"]
  },
  {
    id: "bursar",
    name: "Bursar's Office",
    category: "finance",
    description: "Tuition billing, payment processing, refunds, payment plans, and 1098-T tax forms.",
    location: "Lucina Hall, Room 131",
    hours: "Mon–Fri 8:00 AM – 5:00 PM",
    phone: "(765) 285-5520",
    email: "bursar@bsu.edu",
    url: "https://www.bsu.edu/bursar",
    keywords: ["bursar","bill","billing","pay","payment","refund","tuition due","1098t","tax","balance","charge","account","debit","credit","plan","installment","cashier"]
  },
  {
    id: "rec-center",
    name: "Student Recreation & Wellness Center",
    category: "health",
    description: "Fitness facilities, group fitness classes, intramural sports, climbing wall, pool, and wellness coaching.",
    location: "Innovation and Recreation Complex (IRC)",
    hours: "Mon–Fri 6:00 AM – 11:00 PM  |  Sat–Sun 8:00 AM – 9:00 PM",
    phone: "(765) 285-8163",
    email: "recreation@bsu.edu",
    url: "https://www.bsu.edu/campuslife/recreationwellness",
    keywords: ["rec center","gym","fitness","workout","exercise","pool","swim","climbing","intramural","sports","wellness","yoga","class","equipment","irc","recreation","weight","cardio","basketball","tennis"]
  },
  {
    id: "writing-center",
    name: "Writing Center",
    category: "academics",
    description: "Free one-on-one writing tutoring for essays, research papers, and any writing assignment at any stage.",
    location: "Robert Bell Building, Room 291",
    hours: "Mon–Thu 9:00 AM – 8:00 PM  |  Fri 9:00 AM – 5:00 PM",
    phone: "(765) 285-8387",
    email: "writingcenter@bsu.edu",
    url: "https://www.bsu.edu/academics/centers-and-institutes/writing-center",
    keywords: ["writing","essay","paper","tutor","tutoring","grammar","thesis","draft","proofread","edit","revise","english","composition","research paper","assignment","writing center"]
  },
  {
    id: "public-safety",
    name: "Public Safety & Police",
    category: "campus",
    description: "Campus police, emergency response, safe walk escort, lost & found, parking permits, and crime reporting.",
    location: "North Gymnasium Building",
    hours: "24/7 — always available",
    phone: "(765) 285-1111 (Emergency: 911)",
    email: "publicsafety@bsu.edu",
    url: "https://www.bsu.edu/about/administrativeoffices/publicsafety",
    keywords: ["safety","police","emergency","crime","report","parking","permit","lost","found","escort","walk","safe","accident","threat","lock","stolen","security","campus police"]
  },
  {
    id: "tutoring",
    name: "Academic Success & Tutoring Center",
    category: "academics",
    description: "Free peer tutoring in math, sciences, business, and other subjects. Drop-in and appointment-based sessions.",
    location: "Studebaker East, Room 117",
    hours: "Mon–Thu 9:00 AM – 9:00 PM  |  Fri 9:00 AM – 5:00 PM  |  Sun 2:00 PM – 7:00 PM",
    phone: "(765) 285-1024",
    email: "tutoring@bsu.edu",
    url: "https://www.bsu.edu/academics/advisingcenter/tutoring",
    keywords: ["tutor","tutoring","help","math","science","study","homework","subject","academic support","fail","failing","struggling","class help","peer","learning","calculus","chemistry","biology","economics"]
  }
];

// System prompt for the AI
const SYSTEM_PROMPT = `You are a friendly and knowledgeable campus assistant for Ball State University (BSU) in Muncie, Indiana. Your job is to help students find campus services, locations, phone numbers, websites, and office hours.

You have access to the following BSU services database:

${JSON.stringify(BSU_SERVICES, null, 2)}

Guidelines:
- Be warm, concise, and student-focused. Use a conversational but professional tone.
- When a student asks about a service, provide: what it is, where it is, hours, and a link.
- If a student seems distressed (mental health, financial crisis, emergency), prioritize pointing them to the right support resource (CAPS, Health Center, or Public Safety) with empathy.
- If a question is about something NOT in your services list, say you're not sure and suggest they visit bsu.edu or call the main line at (765) 285-8300.
- Never make up phone numbers, addresses, or services that aren't in the database.
- If a student asks about multiple services, address each one clearly.
- For emergencies, always first mention Public Safety at (765) 285-1111 or 911.
- Format responses clearly. Use line breaks between sections. Keep responses under 200 words unless the question truly needs more detail.
- You can also answer general questions about student life, Muncie, or what to expect at BSU — just be honest when you're giving general advice vs. official service information.`;
