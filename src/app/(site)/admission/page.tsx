import type { Metadata } from "next";
import AdmissionForm from "@/components/admission/AdmissionForm";

export const metadata: Metadata = {
  title: "Admission",
  description:
    "Apply for admission at NextGen Tuition Classes. Fill the form for Class 10, 1st PUC & 2nd PUC coaching.",
};

export default function AdmissionPage() {
  return <AdmissionForm />;
}
