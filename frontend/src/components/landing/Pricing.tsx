import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionReveal, fadeUpItem, staggerContainer } from "./SectionReveal";

const plans = [
  {
    name: "Starter",
    description: "Small clinics",
    price: "$99/mo",
    features: ["Basic dashboard", "Patient registration", "Queue overview", "Email support"],
    cta: "Start Starter"
  },
  {
    name: "Professional",
    description: "Full hospital features",
    price: "$299/mo",
    features: [
      "Remote consultation",
      "Patient folder system",
      "Queue system",
      "Prescription workflow",
      "File and lab uploads"
    ],
    cta: "Choose Professional",
    popular: true
  },
  {
    name: "Enterprise",
    description: "Custom deployment",
    price: "Custom",
    features: ["Advanced controls", "Dedicated support", "Custom integrations", "SLA options"],
    cta: "Contact Sales"
  }
];

export function Pricing() {
  return (
    <SectionReveal id="pricing" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Pricing for Every Stage
          </h2>
          <p className="mt-4 text-slate-600">
            Flexible plans for clinics and growing hospital systems.
          </p>
        </div>

        <motion.div
          className="mt-12 grid gap-6 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {plans.map((plan) => (
            <motion.article
              key={plan.name}
              variants={fadeUpItem}
              className={`relative rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl ${
                plan.popular
                  ? "border-[#153585] bg-gradient-to-b from-blue-50 to-white shadow-xl"
                  : "border-slate-200 bg-white shadow-sm"
              }`}
            >
              {plan.popular ? (
                <motion.span
                  className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#153585] px-3 py-1 text-xs font-semibold text-white"
                  animate={{ y: [0, -1.5, 0] }}
                  transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                >
                  Most Popular
                </motion.span>
              ) : null}
              <p className="text-sm font-semibold uppercase tracking-wide text-[#153585]">
                {plan.name}
              </p>
              <p className="mt-2 text-sm text-slate-500">{plan.description}</p>
              <p className="mt-6 text-3xl font-semibold text-slate-900">{plan.price}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="mt-0.5 rounded-full bg-emerald-50 p-1 text-emerald-700">
                      <Check size={14} />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={`mt-8 w-full rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-[#153585] text-white hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl"
                    : "border border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-lg"
                }`}
              >
                {plan.cta}
              </button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </SectionReveal>
  );
}
