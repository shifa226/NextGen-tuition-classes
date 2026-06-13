import type { Metadata } from "next";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { SITE_NAME, ADDRESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    `Meet the teacher behind ${SITE_NAME}. Experienced, qualified coaching for Class 10 and PUC students.`,
};

const highlights = [
  {
    title: "Concept-First Teaching",
    description:
      "We focus on building strong fundamentals before moving to problem-solving, ensuring students truly understand each topic.",
  },
  {
    title: "Regular Assessments",
    description:
      "Weekly tests and monthly progress reports keep parents informed and students on track for exams.",
  },
  {
    title: "Doubt-Clearing Sessions",
    description:
      "Dedicated time after each class for individual doubt resolution — no question goes unanswered.",
  },
  {
    title: "Exam-Oriented Practice",
    description:
      "Board and PUC previous year papers, sample tests, and time-management strategies for exam success.",
  },
];

const reasons = [
  "Small batches of 10–15 students only",
  "Convenient evening timings (4 PM – 7 PM)",
  "Affordable per-subject monthly fees",
  "Personal attention for every student",
  "Proven track record of board exam results",
  "Friendly, approachable teaching environment",
];

export default function AboutPage() {
  return (
    <>
      <section className="section-padding">
        <div className="container-custom px-4 md:px-6">
          <AnimatedSection>
            <SectionHeading
              title={`About ${SITE_NAME}`}
              subtitle="A trusted local tuition center dedicated to helping students excel in their academics."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-5xl mx-auto">
            <AnimatedSection>
              <div className="glass-card rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-sky to-purple flex items-center justify-center text-navy text-3xl font-bold">
                    N
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">
                      Syeda Shifa
                    </h3>
                    <p className="text-sky font-medium">Founder & Lead Teacher</p>
                  </div>
                </div>
                <p className="text-muted leading-relaxed mb-4">
                At {SITE_NAME}, every student receives personal attention and dedicated guidance to help them succeed academically. As a passionate educator with a strong foundation in Physics, Chemistry, Mathematics, Computer Science, English, and Hindi, my goal is to make learning simple, engaging, and effective.

I believe that every student has the potential to excel when taught with patience, clarity, and the right approach. Unlike large coaching centers, classes are kept focused and interactive, ensuring that each student gets the support they need to build confidence, improve understanding, and achieve excellent results in their examinations.

My commitment is simple: quality teaching, individual attention, and helping students reach their full potential.

                </p>
                <div className="space-y-2 text-sm">
                  <p className="flex gap-2">
                    <span className="text-sky">🎓</span>
                    <span>
                      <strong className="text-foreground">Qualifications:</strong>{" "}
                      B.E in Artificial Intelligence and Machine Learning
                    </span>
                  </p>
                  <p className="flex gap-2">
                    <span className="text-sky">📅</span>
                    <span>
                      <strong className="text-foreground">Experience:</strong>{" "}
                      2+ years teaching Class 10 & PUC. I have also guided my classmates and junior students in understanding challenging concepts with ease and confidence. At {SITE_NAME}, I focus on personalized attention and concept-based learning to help every student succeed.

                    </span>
                  </p>
                  <p className="flex gap-2">
                    <span className="text-sky">📍</span>
                    <span>
                      <strong className="text-foreground">Location:</strong>{" "}
                      {ADDRESS}
                    </span>
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h3 className="text-xl font-bold text-foreground mb-4">
                Our Teaching Methodology
              </h3>
              <div className="space-y-4">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="glass-card rounded-xl p-5"
                  >
                    <h4 className="font-semibold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-muted">{item.description}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy-light/50">
        <div className="container-custom px-4 md:px-6 max-w-3xl mx-auto">
          <AnimatedSection>
            <SectionHeading
              title="Why Students Choose Us"
              subtitle={`What makes ${SITE_NAME} the right choice for your child.`}
            />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-3 glass-card rounded-xl p-4"
                >
                  <span className="text-sky mt-0.5">✓</span>
                  <span className="text-sm text-muted">{reason}</span>
                </li>
              ))}
            </ul>
            <div className="text-center mt-10">
              <Button href="/admission" size="lg">
                Start Your Journey
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
