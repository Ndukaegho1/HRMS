import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white py-14 md:py-20">
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 top-20 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="relative z-10"
        >
          <motion.span
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
            className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-[#153585]"
          >
            Trusted Healthcare Workflow Platform
          </motion.span>
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            className="mt-6 text-4xl font-semibold leading-tight text-slate-900 md:text-5xl"
          >
            Modern Healthcare Operations, Simplified.
          </motion.h1>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600"
          >
            Run consultations from anywhere, manage patient records seamlessly, and
            streamline hospital workflows all in one platform.
          </motion.p>
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/login"
              className="rounded-xl bg-[#153585] px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-blue-700 hover:shadow-xl"
            >
              Start Free Trial
            </Link>
            <a
              href="#contact"
              className="rounded-xl border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-slate-300 hover:shadow-lg"
            >
              Book Demo
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.div
            className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-blue-100/70 via-sky-100/50 to-white blur-2xl"
            animate={{ opacity: [0.55, 0.8, 0.55] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">Operations Dashboard</h3>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                Live
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Patient Queue</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">27</p>
                <p className="mt-2 text-xs text-emerald-600">+11% today</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Doctors Online</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">18</p>
                <p className="mt-2 text-xs text-[#153585]">4 in consultation</p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Consultation Now</p>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Dr. A. Thompson</p>
                  <p className="text-xs text-slate-500">Cardiology, Room 5</p>
                </div>
                <span className="rounded-lg bg-[#153585]/10 px-2.5 py-1 text-xs font-medium text-[#153585]">
                  Video Active
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Patient Record Preview</p>
              <p className="mt-2 text-sm font-semibold text-slate-800">PT-240621-337</p>
              <p className="text-xs text-slate-500">Latest update: Prescription uploaded</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
