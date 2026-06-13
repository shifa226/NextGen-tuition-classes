"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { getWhatsAppUrl, TIMINGS } from "@/lib/constants";

const features = [
  {
    icon: "🕐",
    title: "Evening Timings",
    description: TIMINGS,
  },
  {
    icon: "👥",
    title: "Limited Batch Size",
    description: "Only 10–15 students per batch for focused learning",
  },
  {
    icon: "🎯",
    title: "Individual Attention",
    description: "Personal doubt-clearing and progress tracking for every student",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden section-padding">
      <div className="absolute inset-0 bg-gradient-to-br from-sky/5 via-transparent to-purple/5 pointer-events-none" />
      <div className="absolute top-20 right-0 w-72 h-72 bg-sky/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom px-4 md:px-6 relative">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-sky/10 text-sky border border-sky/20 mb-6">
              Admissions Open · {TIMINGS}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
              Expert Tuition for{" "}
              <span className="gradient-text">
                Class 10, 1st PUC & 2nd PUC
              </span>{" "}
              Students
            </h1>
            <p className="text-lg md:text-xl text-muted mb-8 leading-relaxed">
              Personalized coaching in Physics, Chemistry, Mathematics,
              Computer Science, English, Hindi, C, C++ and Python.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/admission" size="lg">
                Enroll Now
              </Button>
              <Button
                href={getWhatsAppUrl()}
                variant="whatsapp"
                size="lg"
                external
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 max-w-4xl mx-auto"
        >
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <span className="text-3xl mb-3 block">{feature.icon}</span>
              <h3 className="font-semibold text-foreground mb-1">
                {feature.title}
              </h3>
              <p className="text-sm text-muted">{feature.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
