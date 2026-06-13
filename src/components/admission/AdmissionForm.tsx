"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  CLASS_LEVELS,
  SUBJECTS_BY_CLASS,
  buildAdmissionWhatsAppMessage,
  getWhatsAppUrl,
  type ClassLevel,
} from "@/lib/constants";
import {
  validateAdmissionForm,
  hasValidationErrors,
  type ValidationErrors,
} from "@/lib/validation";

function AdmissionFormInner() {
  const searchParams = useSearchParams();
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [classLevel, setClassLevel] = useState<ClassLevel>("Class 10");
  const [subjects, setSubjects] = useState<string[]>([]);
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    const classParam = searchParams.get("class") as ClassLevel | null;
    const subjectParam = searchParams.get("subject");
    if (classParam && CLASS_LEVELS.includes(classParam)) {
      setClassLevel(classParam);
    }
    if (subjectParam) {
      setSubjects([subjectParam]);
    }
  }, [searchParams]);

  const availableSubjects = SUBJECTS_BY_CLASS[classLevel];

  const toggleSubject = (subject: string) => {
    setSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
    setErrors((prev) => ({ ...prev, subjects: undefined }));
  };

  const handleClassChange = (value: ClassLevel) => {
    setClassLevel(value);
    setSubjects([]);
    setErrors((prev) => ({ ...prev, classLevel: undefined, subjects: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData = {
      studentName,
      parentName,
      phone,
      email,
      classLevel,
      subjects,
    };

    const validationErrors = validateAdmissionForm(formData);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const message = buildAdmissionWhatsAppMessage(formData);
    window.location.href = getWhatsAppUrl(message);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="studentName" className="block text-sm font-medium text-foreground mb-2">
            Student Name *
          </label>
          <input
            id="studentName"
            type="text"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              setErrors((prev) => ({ ...prev, studentName: undefined }));
            }}
            className="w-full px-4 py-3 rounded-xl bg-navy border border-border text-foreground placeholder:text-muted focus:outline-none focus:border-sky transition-colors"
            placeholder="Enter student name"
          />
          {errors.studentName && (
            <p className="text-red-400 text-xs mt-1">{errors.studentName}</p>
          )}
        </div>

        <div>
          <label htmlFor="parentName" className="block text-sm font-medium text-foreground mb-2">
            Parent Name *
          </label>
          <input
            id="parentName"
            type="text"
            value={parentName}
            onChange={(e) => {
              setParentName(e.target.value);
              setErrors((prev) => ({ ...prev, parentName: undefined }));
            }}
            className="w-full px-4 py-3 rounded-xl bg-navy border border-border text-foreground placeholder:text-muted focus:outline-none focus:border-sky transition-colors"
            placeholder="Enter parent name"
          />
          {errors.parentName && (
            <p className="text-red-400 text-xs mt-1">{errors.parentName}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            className="w-full px-4 py-3 rounded-xl bg-navy border border-border text-foreground placeholder:text-muted focus:outline-none focus:border-sky transition-colors"
            placeholder="10-digit mobile number"
          />
          {errors.phone && (
            <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email *
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className="w-full px-4 py-3 rounded-xl bg-navy border border-border text-foreground placeholder:text-muted focus:outline-none focus:border-sky transition-colors"
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="classLevel" className="block text-sm font-medium text-foreground mb-2">
            Class *
          </label>
          <select
            id="classLevel"
            value={classLevel}
            onChange={(e) => handleClassChange(e.target.value as ClassLevel)}
            className="w-full px-4 py-3 rounded-xl bg-navy border border-border text-foreground focus:outline-none focus:border-sky transition-colors"
          >
            {CLASS_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          {errors.classLevel && (
            <p className="text-red-400 text-xs mt-1">{errors.classLevel}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <p className="block text-sm font-medium text-foreground mb-3">
            Subject Selection *
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {availableSubjects.map((subject) => (
              <label
                key={subject}
                className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition-colors ${
                  subjects.includes(subject)
                    ? "border-sky bg-sky/10 text-sky"
                    : "border-border hover:border-sky/50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={subjects.includes(subject)}
                  onChange={() => toggleSubject(subject)}
                  className="accent-sky"
                />
                <span className="text-sm">{subject}</span>
              </label>
            ))}
          </div>
          {errors.subjects && (
            <p className="text-red-400 text-xs mt-1">{errors.subjects}</p>
          )}
        </div>
      </div>

      <Button type="submit" variant="whatsapp" size="lg" className="w-full mt-6">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Send Inquiry on WhatsApp
      </Button>
      <p className="text-xs text-muted text-center mt-3">
        You will be redirected to WhatsApp with your details pre-filled. Just tap Send.
      </p>
    </form>
  );
}

export default function AdmissionForm() {
  return (
    <section className="section-padding">
      <div className="container-custom px-4 md:px-6">
        <AnimatedSection>
          <SectionHeading
            title="Admission Form"
            subtitle="Fill in the details below and send your inquiry directly on WhatsApp."
          />
        </AnimatedSection>
        <Suspense fallback={<div className="text-center text-muted">Loading form...</div>}>
          <AdmissionFormInner />
        </Suspense>
      </div>
    </section>
  );
}
