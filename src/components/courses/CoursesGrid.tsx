"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { COURSES, formatCurrency, CLASS_LEVELS, type ClassLevel } from "@/lib/constants";

interface CourseCardProps {
  subject: string;
  classLevel: ClassLevel;
  fee: number;
}

function CourseCard({ subject, classLevel, fee }: CourseCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col h-full hover:border-sky/40 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-medium text-sky uppercase tracking-wide mb-1">
            {classLevel}
          </p>
          <h3 className="text-xl font-bold text-foreground">{subject}</h3>
        </div>
        <div className="h-10 w-10 rounded-xl bg-purple/20 flex items-center justify-center text-purple text-lg">
          {classLevel === "Coding" ? "💻" : "📚"}
        </div>
      </div>
      <p className="text-2xl font-bold text-foreground mb-1">
        {formatCurrency(fee)}
        <span className="text-sm font-normal text-muted">/month</span>
      </p>
      <p className="text-sm text-muted mb-6 flex-1">
        {classLevel === "Coding"
          ? "Hands-on programming coaching from basics to advanced concepts."
          : "Small batch coaching with individual attention and regular assessments."}
      </p>
      <Button
        href={`/admission?class=${encodeURIComponent(classLevel)}&subject=${encodeURIComponent(subject)}`}
        variant="outline"
        size="sm"
        className="w-full"
      >
        Enroll
      </Button>
    </div>
  );
}

interface CoursesGridProps {
  filterClass?: ClassLevel;
  showHeading?: boolean;
}

export default function CoursesGrid({
  filterClass,
  showHeading = true,
}: CoursesGridProps) {
  const filtered = filterClass
    ? COURSES.filter((c) => c.classLevel === filterClass)
    : COURSES;

  const grouped = CLASS_LEVELS.filter(
    (level) => !filterClass || level === filterClass
  );

  return (
    <section className="section-padding" id="courses">
      <div className="container-custom px-4 md:px-6">
        {showHeading && (
          <AnimatedSection>
            <SectionHeading
              title="Our Courses"
              subtitle="Affordable subject-wise coaching for board exams, PUC, and programming."
            />
          </AnimatedSection>
        )}

        {grouped.map((level) => {
          const levelCourses = filtered.filter((c) => c.classLevel === level);
          if (!levelCourses.length) return null;

          const fee = levelCourses[0].fee;

          return (
            <div key={level} className="mb-12 last:mb-0">
              <AnimatedSection>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
                  <h3 className="text-2xl font-bold text-foreground">{level}</h3>
                  <span className="text-sm text-muted">
                    {formatCurrency(fee)} per subject/month
                  </span>
                </div>
              </AnimatedSection>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {levelCourses.map((course, index) => (
                  <AnimatedSection key={`${course.classLevel}-${course.subject}`} delay={index * 0.05}>
                    <CourseCard {...course} />
                  </AnimatedSection>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
