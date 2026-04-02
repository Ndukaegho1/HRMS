import { motion } from "framer-motion";
import { SectionReveal } from "./SectionReveal";

export function ProductDemo() {
  return (
    <SectionReveal className="bg-white py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            One Workflow for Nurses, Doctors, and Admin Teams
          </h2>
          <p className="mt-5 text-slate-600">
            Monitor intake queues, launch consultations, update records, and coordinate care
            from one operating dashboard. MedLink Pro reduces manual handoffs and keeps
            everyone aligned.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-slate-600">
            <li className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              Real-time queue and consultation status visibility.
            </li>
            <li className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              Instant handoff from consultation to prescription.
            </li>
            <li className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              Persistent records with complete visit timeline context.
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-100/70 to-sky-100/50 blur-2xl"
            animate={{ opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="text-sm font-semibold text-slate-900">Consultation Workspace</h3>
              <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-[#153585]">
                Session Active
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Current Patient</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">PT-200421-121</p>
                <p className="text-xs text-slate-500">Queue #04</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Assigned Doctor</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">Dr. M. Ibrahim</p>
                <p className="text-xs text-slate-500">General Medicine</p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Latest Note</p>
              <p className="mt-2 text-sm text-slate-700">
                Mild respiratory symptoms observed. Lab request submitted and follow-up in
                48 hours.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionReveal>
  );
}
