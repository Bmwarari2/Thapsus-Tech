/**
 * Thapsus-HR, the HR platform Thapsus builds and runs (https://hr.thapsus.org).
 *
 * Every claim here is checked against the product itself (its build brief, sub-processor list and code) and only
 * says what is true today: the UK region is live; the EU and US regions are built in and open later. No prices are
 * repeated here (they live on the product's own pricing page), and no customer names or logos. Every screen shows
 * a fictional company with fictional people.
 */
export const hr = {
  name: "Thapsus-HR",
  url: "https://hr.thapsus.org",
  signupUrl: "https://hr.thapsus.org/signup",
  pricingUrl: "https://hr.thapsus.org/pricing",
  trustUrl: "https://hr.thapsus.org/trust",
  /** The narrated product tour on Thapsus-HR's own site. */
  tourUrl: "https://hr.thapsus.org/#tour",
  /** From the product's billing settings. */
  trialDays: 30,
} as const;

export const hrFeatures = [
  {
    icon: "users",
    title: "People and organisation",
    text: "Every person in one place, with dated history and future changes, several legal entities, an org chart and documents to sign on a phone.",
  },
  {
    icon: "booking",
    title: "Time off, rotas and clocking in",
    text: "Leave policies, public holidays and sickness, rotas checked against working-time rules, and clocking in from a phone or a shared kiosk.",
  },
  {
    icon: "shield",
    title: "Compliance",
    text: "Right-to-work checks, gender pay gap reporting and certificates tracked for you, with a feed of changes to the rules you follow.",
  },
  {
    icon: "reports",
    title: "Reports and exports",
    text: "Ready-made reports and a report builder, limited to the people and fields each person may see. Export everything in open formats.",
  },
  {
    icon: "forms",
    title: "Approvals and tasks",
    text: "Requests go to the right person with the facts beside them, and joiners and leavers follow checklists you set.",
  },
  {
    icon: "data",
    title: "Payroll and IT hand-over",
    text: "Thapsus-HR doesn’t run payroll: it hands your payroll provider clean starter, leaver and change data, and closes a leaver’s access on their last day.",
  },
] as const;

/** Each is true of the product today (see the note at the top of this file). */
export const hrFacts = [
  {
    icon: "pin",
    title: "Your data stays in your region",
    text: "UK workspaces are hosted on Google Cloud in London, with backups across separate zones in London. Every record, file, backup and email stays in the region your company chose. EU (Frankfurt) and US regions are built in and open later.",
  },
  {
    icon: "check",
    title: "Employment rules as dated data",
    text: "Leave entitlements, working-time limits and other rules are kept as dated data, each with its official source and the date it was checked, never guessed in code.",
  },
  {
    icon: "unlock",
    title: "Accessible to everyone",
    text: "Built to WCAG 2.2 AA and tested with automated accessibility checks on every screen, with keyboard and screen-reader support.",
  },
  {
    icon: "phone",
    title: "Works on any phone",
    text: "Install it from the browser like an app. Request time off, swap shifts, clock in and approve requests on the go.",
  },
  {
    icon: "shield",
    title: "Secure by default",
    text: "Each company’s data is kept apart in the database itself. Two-step sign-in with an authenticator app or passkey, single sign-on (SAML or OpenID Connect), and an audit log of every change.",
  },
] as const;

export const hrFaq = [
  {
    q: "Who is Thapsus-HR for?",
    a: "Employers in the UK today, from a few people to large organisations. The EU and US regions are built in and open later; each company’s data stays in the region it chooses.",
  },
  {
    q: "How do I try it?",
    a: `Create a workspace at hr.thapsus.org. You get a ${hr.trialDays}-day free trial, and you can book a demo with us first if you’d like a walk-through.`,
  },
  {
    q: "What does it cost?",
    a: "Prices are published on Thapsus-HR’s own pricing page, by company size. Monthly plans can be cancelled at any time.",
  },
  {
    q: "Does it run payroll?",
    a: "No. Thapsus-HR keeps your people data and hands your payroll provider clean, checked data for starters, leavers and changes.",
  },
  {
    q: "Where is my data kept?",
    a: "For UK companies, on Google Cloud in London. Records, files, backups and emails stay in that region. The full list of sub-processors is on Thapsus-HR’s trust page.",
  },
  {
    q: "Can I get my data out?",
    a: "Yes. You can export everything in open formats at any time. A second administrator approves each full export, so a stolen password alone can’t take your data.",
  },
] as const;

export type TourStep = {
  id: string;
  title: string;
  caption: string;
  alt: string;
  device: "desktop" | "phone";
};

/** The product tour: screens of a fictional company, Northwind Fictional Ltd. */
export const hrTour: TourStep[] = [
  {
    id: "home",
    title: "Start where the work is",
    caption: "Home shows what needs your decision, tasks that are due and your organisation at a glance.",
    alt: "Thapsus-HR home screen for the fictional company Northwind Fictional Ltd: quick actions, a ‘You’re all caught up’ card and headcount tiles showing 25 active people.",
    device: "desktop",
  },
  {
    id: "people",
    title: "Everyone in one place",
    caption: "The people directory, with job titles, departments, locations and start dates you can search and filter.",
    alt: "Thapsus-HR people directory listing fictional employees with their job titles, departments, locations, start dates and status.",
    device: "desktop",
  },
  {
    id: "add-person",
    title: "Hire someone in five steps",
    caption: "Place the new starter, set their pay and terms, and choose what to send. Their record is created when you finish.",
    alt: "The ‘Hire someone’ form in Thapsus-HR, step 1 of 5: legal first and last name, personal email and start date.",
    device: "desktop",
  },
  {
    id: "rota",
    title: "Plan the week",
    caption: "Build rotas by location, apply templates and publish the week when it’s ready. Drafts stay hidden until then.",
    alt: "Thapsus-HR team rota for a week in December, with buttons to add an open shift, apply or save a template and publish the week.",
    device: "desktop",
  },
  {
    id: "compliance",
    title: "Stay on the right side of the rules",
    caption: "Right-to-work checks, I-9 forms, certificates and reporting duties, with what needs attention first.",
    alt: "Thapsus-HR compliance overview showing right-to-work records needing action, Form I-9 counts, certificates and a gender pay gap reporting note.",
    device: "desktop",
  },
  {
    id: "reports",
    title: "Answers, not spreadsheets",
    caption: "Ready-made reports for headcount, turnover, absence and overtime, or build your own.",
    alt: "Thapsus-HR report catalogue with headcount, headcount history, turnover, absence and overtime reports and a ‘Build a report’ button.",
    device: "desktop",
  },
  {
    id: "phone-home",
    title: "In your pocket",
    caption: "The same app on a phone: approvals, reports and adding people, with the navigation at your thumb.",
    alt: "Thapsus-HR on a phone: the home screen with quick actions, the ‘Needs doing’ card and the bottom navigation bar.",
    device: "phone",
  },
];
