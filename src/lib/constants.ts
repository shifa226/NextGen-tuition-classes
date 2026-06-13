export const SITE_NAME = "NextGen Tuition Classes";

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918867756341";

export const PHONE_NUMBER =
  process.env.NEXT_PUBLIC_PHONE_NUMBER || "+91 88677 56341";

export const EMAIL = process.env.NEXT_PUBLIC_EMAIL || "info@nextgentuition.com";

export const ADDRESS =
  process.env.NEXT_PUBLIC_ADDRESS ||
  "392, J.C.Nagar, Bengaluru, Karnataka 560006, India";

export const GOOGLE_MAPS_EMBED =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED ||
  "https://maps.google.com/maps?q=392,+J.C.Nagar,+Bengaluru,+Karnataka+560006,+India&hl=en&z=16&output=embed";

export const TIMINGS = "4:00 PM – 7:00 PM";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/admission", label: "Admission" },
  { href: "/contact", label: "Contact" },
] as const;

export type ClassLevel = "Class 10" | "1st PUC" | "2nd PUC" | "Coding";

export interface Course {
  subject: string;
  classLevel: ClassLevel;
  fee: number;
}

export const COURSES: Course[] = [
  { subject: "Physics", classLevel: "Class 10", fee: 2000 },
  { subject: "Chemistry", classLevel: "Class 10", fee: 2000 },
  { subject: "Mathematics", classLevel: "Class 10", fee: 2000 },
  { subject: "Computer Science", classLevel: "Class 10", fee: 2000 },
  { subject: "English", classLevel: "Class 10", fee: 2000 },
  { subject: "Hindi", classLevel: "Class 10", fee: 2000 },
  { subject: "Physics", classLevel: "1st PUC", fee: 3000 },
  { subject: "Chemistry", classLevel: "1st PUC", fee: 3000 },
  { subject: "Mathematics", classLevel: "1st PUC", fee: 3000 },
  { subject: "Computer Science", classLevel: "1st PUC", fee: 3000 },
  { subject: "Physics", classLevel: "2nd PUC", fee: 3000 },
  { subject: "Chemistry", classLevel: "2nd PUC", fee: 3000 },
  { subject: "Mathematics", classLevel: "2nd PUC", fee: 3000 },
  { subject: "Computer Science", classLevel: "2nd PUC", fee: 3000 },
  { subject: "C", classLevel: "Coding", fee: 4000 },
  { subject: "C++", classLevel: "Coding", fee: 4000 },
  { subject: "Python", classLevel: "Coding", fee: 4000 },
];

export const SUBJECTS_BY_CLASS: Record<ClassLevel, string[]> = {
  "Class 10": [
    "Physics",
    "Chemistry",
    "Mathematics",
    "Computer Science",
    "English",
    "Hindi",
  ],
  "1st PUC": ["Physics", "Chemistry", "Mathematics", "Computer Science"],
  "2nd PUC": ["Physics", "Chemistry", "Mathematics", "Computer Science"],
  Coding: ["C", "C++", "Python"],
};

export const CLASS_LEVELS: ClassLevel[] = [
  "Class 10",
  "1st PUC",
  "2nd PUC",
  "Coding",
];

export const FAQS = [
  {
    question: "What are the tuition timings?",
    answer: `Classes run from ${TIMINGS}, Monday through Saturday. This schedule is designed for students who attend regular school during the day.`,
  },
  {
    question: "What are the monthly fees?",
    answer:
      "Class 10 subjects are ₹2,000 per subject per month. 1st PUC and 2nd PUC subjects are ₹3,000 per subject per month. Coding subjects (C, C++, Python) are ₹4,000 per subject per month. You can enroll in one or multiple subjects.",
  },
  {
    question: "Which subjects are offered?",
    answer:
      "Class 10: Physics, Chemistry, Mathematics, Computer Science, English, and Hindi. 1st PUC & 2nd PUC: Physics, Chemistry, Mathematics, and Computer Science. Coding: C, C++, and Python.",
  },
  {
    question: "How do I enroll my child?",
    answer:
      "Fill out the admission form on our website or message us on WhatsApp. We will contact you within 24 hours to confirm batch availability and start date.",
  },
  {
    question: "What is the batch size?",
    answer:
      "We maintain small batches of 10–15 students to ensure individual attention. Each student receives personalised doubt-clearing and progress tracking.",
  },
  {
    question: "Is there a trial class available?",
    answer:
      "Yes, we offer one free demo class so students and parents can experience our teaching style before enrolling. Contact us on WhatsApp to schedule.",
  },
];

export function getWhatsAppUrl(message?: string) {
  const defaultMessage =
    "Hello! I am interested in enrolling at NextGen Tuition Classes. Please share more details.";
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function buildAdmissionWhatsAppMessage(data: {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  classLevel: string;
  subjects: string[];
}) {
  return `Hello! I would like to submit an admission inquiry for NextGen Tuition Classes.
Student Name: ${data.studentName.trim()}
Parent Name: ${data.parentName.trim()}
Phone: ${data.phone.replace(/\D/g, "")}
Email: ${data.email.trim()}
Class: ${data.classLevel}
Subjects: ${data.subjects.join(", ")}`;
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
