import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionReveal } from "./SectionReveal";

export function CTASection() {
  return (
    <SectionReveal id="contact" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 px-8 py-14 text-center shadow-xl md:px-16"
        >
          <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-sky-200/40 blur-3xl" />

          <h2 className="relative text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Transform Your Hospital Operations Today
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-slate-600">
            Bring consultations, records, queue management, and care coordination into one
            trusted platform.
          </p>
          <div className="relative mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/login"
              className="rounded-xl bg-[#153585] px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-blue-700 hover:shadow-xl"
            >
              Start Free Trial
            </Link>
            <a
              href="mailto:hello@medlinkpro.com"
              className="rounded-xl border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-slate-300 hover:shadow-lg"
            >
              Request Demo
            </a>
          </div>
        </motion.div>
      </div>
    </SectionReveal>
  );
}
