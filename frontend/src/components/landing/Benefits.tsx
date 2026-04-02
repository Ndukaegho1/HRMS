import type { LucideIcon } from "lucide-react";
import { Clock, Gauge, FolderOpen, Video, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import { SectionReveal, fadeUpItem, staggerContainer } from "./SectionReveal";

type Benefit = {
  title: string;
  icon: LucideIcon;
};

const benefits: Benefit[] = [
  { title: "Reduce patient waiting time", icon: Clock },
  { title: "Improve doctor efficiency", icon: Gauge },
  { title: "Access records instantly", icon: FolderOpen },
  { title: "Enable remote consultations", icon: Video },
  { title: "Scale hospital operations", icon: Building2 }
];

export function Benefits() {
  return (
    <SectionReveal className="bg-slate-50 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Outcomes Your Team Can Feel
          </h2>
          <p className="mt-4 text-slate-600">
            MedLink Pro is designed to improve throughput without sacrificing care quality.
          </p>
        </div>

        <motion.div
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.article
                key={benefit.title}
                variants={fadeUpItem}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-blue-200 hover:shadow-xl"
              >
                <div className="inline-flex rounded-xl bg-[#153585]/10 p-3 text-[#153585]">
                  <Icon size={18} />
                </div>
                <h3 className="mt-4 text-sm font-semibold leading-relaxed text-slate-800">
                  {benefit.title}
                </h3>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </SectionReveal>
  );
}
