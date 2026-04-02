import { motion } from "framer-motion";
import { SectionReveal, fadeUpItem, staggerContainer } from "./SectionReveal";

const steps = [
  {
    title: "Patient is registered by nurse",
    description: "Patient profile, vitals, and visit reason are captured in one intake flow."
  },
  {
    title: "Patient enters queue and is assigned a doctor",
    description: "Queue intelligence routes each case based on availability and department."
  },
  {
    title: "Doctor consults remotely or onsite",
    description: "Clinicians open consultation and access records in real time."
  },
  {
    title: "Prescription and records are saved instantly",
    description: "Visit summary, prescriptions, and files are stored without overwriting history."
  }
];

export function HowItWorks() {
  return (
    <SectionReveal id="how-it-works" className="bg-slate-50 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            How MedLink Pro Works
          </h2>
          <p className="mt-4 text-slate-600">
            From intake to completion, every step is traceable and coordinated.
          </p>
        </div>

        <motion.div
          className="relative mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent xl:block" />
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              variants={fadeUpItem}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#153585] text-sm font-semibold text-white shadow-lg shadow-blue-200">
                {index + 1}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </SectionReveal>
  );
}
