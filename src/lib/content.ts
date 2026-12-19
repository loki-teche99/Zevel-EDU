export const NAV = [
  { label: "Home", href: "/" },
  {
    label: "Platform",
    href: "/platform",
    children: [
      { label: "Academic management", href: "/platform#academic", note: "Admissions, classes, calendar" },
      { label: "School operations", href: "/platform#operations", note: "Staff, attendance, leave" },
      { label: "Learning & communication", href: "/platform#learning", note: "Homework, announcements, results" },
      { label: "Financial management", href: "/platform#finance", note: "Fees, payments, receipts" },
      { label: "Reporting", href: "/platform#reporting", note: "Dashboards and insight" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "For school owners", href: "/solutions#owners", note: "Operational visibility" },
      { label: "For principals", href: "/solutions#principals", note: "Centralised oversight" },
      { label: "For teachers", href: "/solutions#teachers", note: "Simplified daily work" },
      { label: "For parents", href: "/solutions#parents", note: "Convenient updates" },
      { label: "For students", href: "/solutions#students", note: "Academic access" },
    ],
  },
  { label: "Security", href: "/security" },
  { label: "About", href: "/about" },
  {
    label: "Resources",
    href: "/faq",
    children: [
      { label: "Frequently asked questions", href: "/faq", note: "Straight answers for schools" },
      { label: "Contact & demonstrations", href: "/contact", note: "Speak with the MAHARSHI team" },
      { label: "Security & privacy", href: "/security", note: "How to review trust and data practices" },
    ],
  },
] as const;

/* ------------------------------------------------------------------ */

export type Status = "available" | "rollout" | "planned";

export type Feature = { name: string; detail: string; status: Status };
export type FeatureGroup = {
  id: string;
  index: string;
  title: string;
  summary: string;
  image?: string;
  items: Feature[];
};

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: "academic",
    index: "01",
    title: "Academic management",
    summary:
      "The structural backbone of the school year — who is admitted, which section they sit in, what they are taught, and when.",
    image: "/images/classroom.webp",
    items: [
      { name: "Student admissions & profiles", detail: "Enrol a student once and carry the record forward — guardian details, contact, documents and history kept in one profile.", status: "available" },
      { name: "Classes & sections", detail: "Organise the school into classes, sections and roll numbers that stay consistent across every module.", status: "available" },
      { name: "Academic year management", detail: "Open a new session, roll records forward and close the previous year without re-entering data.", status: "available" },
      { name: "Subject management", detail: "Define subjects per class and section, with the teachers assigned to each.", status: "available" },
      { name: "Timetables & academic calendar", detail: "Weekly period layouts and a shared calendar of terms, exams and school events.", status: "rollout" },
    ],
  },
  {
    id: "operations",
    index: "02",
    title: "School operations",
    summary:
      "The daily running of the building — staff, presence, permissions and rooms — recorded once and readable by everyone who needs it.",
    image: "/images/assembly.webp",
    items: [
      { name: "Staff & teacher management", detail: "A staff register with roles, subject allocations and contact details, searchable in one place.", status: "available" },
      { name: "Attendance", detail: "Daily class-wise attendance for students and staff, with registers that build themselves as the day is marked.", status: "available" },
      { name: "Leave management", detail: "Requests, approvals and balances handled as a record rather than a note in a diary.", status: "available" },
      { name: "Classroom management", detail: "Section-level context — class teachers, room assignments and the day's schedule at a glance.", status: "available" },
    ],
  },
  {
    id: "learning",
    index: "03",
    title: "Learning & communication",
    summary:
      "Everything that travels between the classroom and the home — set by the teacher, seen by the parent, kept as a record.",
    image: "/images/parent-teacher.webp",
    items: [
      { name: "Homework", detail: "Assign work to a class or section, with the date set and the submission status visible afterwards.", status: "available" },
      { name: "Announcements", detail: "Publish circulars and notices to a class, a section or the whole school from a single composer.", status: "available" },
      { name: "Parent–school communication", detail: "A shared channel for notices, updates and messages so information does not stop at the school gate.", status: "available" },
      { name: "Examinations & results", detail: "Exam definitions, mark entry and published results with per-subject breakdowns.", status: "rollout" },
    ],
  },
  {
    id: "finance",
    index: "04",
    title: "Financial management",
    summary:
      "Fee structure, what has been collected, what is pending, and a receipt the parent can hold on to.",
    image: "/images/school-owner.webp",
    items: [
      { name: "Fee management", detail: "Define fee heads and structures per class, then track what is due and what has been cleared.", status: "available" },
      { name: "Payment records", detail: "Every payment recorded against the student it belongs to, with date, mode and reference.", status: "available" },
      { name: "Fee summaries & receipts", detail: "Class-wise and student-wise summaries, plus receipts issued against recorded payments.", status: "available" },
    ],
  },
  {
    id: "reporting",
    index: "05",
    title: "Reporting",
    summary:
      "The same data, arranged for a decision — for the class teacher on Monday morning and the principal on the first of the month.",
    image: "/images/library.webp",
    items: [
      { name: "Dashboards", detail: "Attendance, enrolment and fee position summarised for the roles that need to see them.", status: "available" },
      { name: "Attendance reports", detail: "Day, week and period views of attendance by class and section, ready to review or export.", status: "available" },
      { name: "Academic & operational insight", detail: "Patterns across marks, attendance and collections that are hard to see in a paper register.", status: "rollout" },
    ],
  },
];

export const CHALLENGES = [
  { n: "01", title: "Records scattered across notebooks and spreadsheets", body: "Admission files in one cupboard, fee ledgers in another, attendance in a register nobody can search." },
  { n: "02", title: "Communication that ends at the school gate", body: "Circulars reach homes late, messages are relayed through children, and there is no shared record of what was said." },
  { n: "03", title: "Attendance and fee chasing by hand", body: "Staff spend hours compiling figures that are outdated by the time they are written down." },
  { n: "04", title: "No single view of the school", body: "Owners and principals piece together a picture from phone calls instead of from data." },
  { n: "05", title: "Parent engagement that fades after admission", body: "Families hear from the school only at result time, when the relationship should be continuous." },
];

export const STEPS = [
  { n: "01", title: "Set up the school", body: "Classes, sections, academic year, subjects and fee structure are configured as part of the school's setup plan." },
  { n: "02", title: "Bring in the records", body: "Student and staff records are loaded, either from your existing files or entered as admissions come in." },
  { n: "03", title: "Roles are assigned", body: "Each person signs in to their own workspace — teachers, class teachers, accountants, principals, administrators." },
  { n: "04", title: "The school runs on it", body: "Attendance, homework, notices, fees and reports happen daily, and parents receive what is published to them." },
];

export const PERSONAS = [
  {
    id: "owners",
    index: "01",
    role: "School owners",
    headline: "Operational visibility without waiting for a phone call",
    body: "Enrolment, attendance trends and fee collections are the health of the institution. MAHARSHI puts those figures in front of you as they stand, across the classes and sections you own, so decisions rest on the record rather than on recollection.",
    points: ["Collection and outstanding position by class", "Enrolment movement across the academic year", "A consistent view whether you run one school or several"],
    image: "/images/campus-hero.webp",
  },
  {
    id: "principals",
    index: "02",
    role: "Principals",
    headline: "The whole school on one desk",
    body: "Who is present, which classes are running, what has been announced, what examinations are scheduled — a principal's day is a hundred small checks. Centralised oversight means those checks take minutes instead of corridors.",
    points: ["Day-level attendance across sections", "Staff presence and leave in the same view", "Notice and homework activity visible by class"],
    image: "/images/assembly.webp",
  },
  {
    id: "teachers",
    index: "03",
    role: "Teachers",
    headline: "Less paperwork between periods",
    body: "Marking attendance, assigning homework, sending a notice to parents — each of these is a few taps inside the same workspace, and each leaves a record you do not have to compile again at the end of the month.",
    points: ["Attendance and homework from one screen", "Notices to a class or the whole school", "Leave requests raised and tracked in the system"],
    image: "/images/classroom.webp",
  },
  {
    id: "parents",
    index: "04",
    role: "Parents",
    headline: "The school day, without the guesswork",
    body: "Parents receive the notices, homework and updates published for their child's class in one place, and can see fee status and receipts without calling the school office during working hours.",
    points: ["Announcements and homework in one feed", "Fee dues and payment receipts on record", "Fewer missed notices, fewer follow-up calls"],
    image: "/images/parent-teacher.webp",
  },
  {
    id: "students",
    index: "05",
    role: "Students",
    headline: "Academic information that is easy to reach",
    body: "Students see their own timetable, homework, examination results and attendance in a single view — the same information the school holds, presented so it is actually usable.",
    points: ["Homework and deadlines in one place", "Results with subject-wise detail", "Attendance that is visible before it becomes a problem"],
    image: "/images/library.webp",
  },
];

export const SECURITY_PILLARS = [
  {
    index: "01",
    title: "Secure authentication",
    body: "Authentication should use secure password storage, protected transport and managed sessions. The exact controls should be verified against the deployed release.",
    icon: "lock",
  },
  {
    index: "02",
    title: "Role-based access",
    body: "Permissions should reflect each person's responsibilities, with access limited to the records and actions required for that role.",
    icon: "key",
  },
  {
    index: "03",
    title: "School-level data isolation",
    body: "School-level boundaries should be enforced consistently across the application, background work and reporting paths.",
    icon: "layers",
  },
  {
    index: "04",
    title: "Student data privacy",
    body: "Schools should be able to understand what student and guardian information is collected, why it is needed, how long it is retained and how requests are handled.",
    icon: "shield",
  },
  {
    index: "05",
    title: "Secure data handling",
    body: "Transport protection, production access, auditability and data minimisation should be documented and reviewed for the deployed environment.",
    icon: "server",
  },
  {
    index: "06",
    title: "Backup & recovery",
    body: "Backup frequency, retention, restore testing and recovery targets should be confirmed with the hosting operator before a school relies on them.",
    icon: "refresh",
  },
];

export const FAQS = [
  {
    q: "What is MAHARSHI?",
    a: "MAHARSHI is a school management platform. It brings admissions, classes, attendance, staff, homework, announcements, examinations, fees and reporting into one system that a school and its families can use together.",
  },
  {
    q: "Which features are available today?",
    a: "Academic management, school operations, learning and communication, financial management and reporting are described in full on the Platform page, and each entry there is labelled with its current status — available, in rollout, or planned. We would rather show you the real state of the product than describe everything as finished.",
  },
  {
    q: "How long does onboarding take?",
    a: "It depends on the size of the school, the modules selected and the state of your existing records. The sequence typically includes configuring classes, sections, academic year, subjects and fee structure; preparing student and staff records; and assigning access. We will agree a realistic onboarding plan with you before work begins.",
  },
  {
    q: "Can parents access the platform?",
    a: "Yes. Parents see the notices, homework, attendance, results and fee information published for their child's class. Each family sees only their own child's records.",
  },
  {
    q: "How is student data kept private?",
    a: "The platform is designed around role-based access and school-level data boundaries. During onboarding, ask us to demonstrate the exact permissions and isolation controls available in the current deployment. Read the Security page for the review points.",
  },
  {
    q: "A family has more than one child in the school — how does that work?",
    a: "Each child keeps their own student record, and a parent account can hold more than one of them. You switch between children rather than maintaining separate logins.",
  },
  {
    q: "What kind of support do schools get?",
    a: "The onboarding and support arrangements are agreed with each school. During your demonstration, we will explain the available setup assistance, training, support channel and response expectations before you decide.",
  },
  {
    q: "Do I need to install anything?",
    a: "The exact access method depends on the rollout and the user role. Ask us during your demonstration which web and mobile experiences are currently available for your school.",
  },
  {
    q: "Can we see it before deciding?",
    a: "Yes — that is what the demonstration is for. Book a demo and we will walk through your own scenarios: your classes, your fee structure, your questions.",
  },
  {
    q: "Does MAHARSHI replace the teachers who run the school?",
    a: "No. It replaces the register, the spreadsheet and the notice board. The judgement stays with the people who know the children.",
  },
];
