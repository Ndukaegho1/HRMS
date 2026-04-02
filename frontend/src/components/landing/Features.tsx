import type { LucideIcon } from "lucide-react";
import {
  BellRing,
  Clock3,
  FileStack,
  FolderHeart,
  Pill,
  Stethoscope
} from "lucide-react";
import { motion } from "framer-motion";
import { SectionReveal, fadeUpItem, staggerContainer } from "./SectionReveal";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const features: Feature[] = [
  {
    title: "Remote Consultation",
    description: "Doctors can consult patients from anywhere with low-latency, secure sessions.",
    icon: Stethoscope
  },
  {
    title: "Patient Records",
    description: "Centralized patient folders with visit history, vitals, notes, and prescriptions.",
    icon: FolderHeart
  },
  {
    title: "Queue Management",
    description: "Smart patient flow from nurse intake to doctor assignment and completion.",
    icon: Clock3
  },
  {
    title: "Prescription System",
    description: "Structured digital prescriptions shared instantly with frontline staff.",
    icon: Pill
  },
  {
    title: "File & Lab Uploads",
    description: "Store scans, lab results, and documents with reliable cloud-backed access.",
    icon: FileStack
  },
  {
    title: "Real-Time Updates",
    description: "Instant notifications keep teams synchronized during every consultation stage.",
    icon: BellRing
  }
];

export function Features() {
  return (
    <SectionReveal id="features" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Built for Modern Hospital Operations
          </h2>
          <p className="mt-4 text-slate-600">
            MedLink Pro unifies clinical workflows into one secure, scalable system.
          </p>
        </div>

        <motion.div
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                variants={fadeUpItem}
                className="group rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50/40 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-blue-200 hover:shadow-xl"
              >
                <div className="inline-flex rounded-xl bg-[#153585]/10 p-3 text-[#153585] transition-colors group-hover:bg-[#153585]/15">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </SectionReveal>
  );
}
