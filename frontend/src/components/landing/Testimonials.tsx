import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionReveal, fadeUpItem, staggerContainer } from "./SectionReveal";

const testimonials = [
  {
    quote:
      "MedLink Pro reduced our consultation bottlenecks and gave leadership a clear operational view.",
    name: "Tina Williams",
    role: "Hospital Administrator",
    org: "Northbridge Medical Center"
  },
  {
    quote:
      "I can review patient history and update notes during the call without switching systems.",
    name: "Dr. Samuel Ojo",
    role: "Consulting Physician",
    org: "CityCare Clinics"
  },
  {
    quote:
      "It helped us standardize queue handling and improve patient experience across all shifts.",
    name: "Marco Bell",
    role: "Clinic Owner",
    org: "WellSpring Health Group"
  }
];

export function Testimonials() {
  return (
    <SectionReveal className="bg-slate-50 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            What Healthcare Leaders Say
          </h2>
          <p className="mt-4 text-slate-600">
            Trusted by teams focused on efficiency, quality, and continuity of care.
          </p>
        </div>

        <motion.div
          className="mt-12 grid gap-6 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((testimonial) => (
            <motion.article
              key={testimonial.name}
              variants={fadeUpItem}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl"
            >
              <Quote size={18} className="text-[#153585]" />
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{testimonial.quote}</p>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-sm font-semibold text-slate-900">{testimonial.name}</p>
                <p className="text-xs text-slate-500">
                  {testimonial.role}, {testimonial.org}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </SectionReveal>
  );
}
