import { motion } from "framer-motion";
import { SectionReveal, fadeUpItem, staggerContainer } from "./SectionReveal";

const trustedBy = ["Northbridge Health", "CityCare Clinics", "Aster Medical", "WellSpring Hospital", "BlueOak Health"];

export function TrustSection() {
  return (
    <SectionReveal className="bg-slate-50 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
          Trusted by hospitals and clinics
        </p>

        <motion.div
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {trustedBy.map((name) => (
            <motion.div
              key={name}
              variants={fadeUpItem}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-5 text-center text-sm font-semibold text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lg"
            >
              {name}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionReveal>
  );
}
