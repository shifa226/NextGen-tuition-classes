import Hero from "@/components/home/Hero";
import CoursesGrid from "@/components/courses/CoursesGrid";
import ParentFeedback from "@/components/home/ParentFeedback";
import FAQ from "@/components/home/FAQ";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import { getWhatsAppUrl } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CoursesGrid />
      <ParentFeedback />
      <FAQ />
      <section className="section-padding bg-gradient-to-r from-sky/10 to-purple/10">
        <div className="container-custom px-4 md:px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-muted mb-8 max-w-xl mx-auto">
              Join our small-batch evening classes and give your child the
              individual attention they deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/admission" size="lg">
                Enroll Now
              </Button>
              <Button href={getWhatsAppUrl()} variant="whatsapp" size="lg" external>
                WhatsApp Us
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
