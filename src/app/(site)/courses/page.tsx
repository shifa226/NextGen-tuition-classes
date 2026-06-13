import type { Metadata } from "next";
import CoursesGrid from "@/components/courses/CoursesGrid";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Browse tuition courses for Class 10, 1st PUC, 2nd PUC and Coding. Physics, Chemistry, Maths, CS, English, Hindi, C, C++ & Python.",
};

export default function CoursesPage() {
  return <CoursesGrid />;
}
