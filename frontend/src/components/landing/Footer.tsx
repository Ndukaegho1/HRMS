import { Globe, Mail, MessageSquare } from "lucide-react";

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "#home" },
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "Contact", href: "#contact" },
      { label: "Login", href: "/login" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-xl font-semibold text-[#153585]">MedLink Pro</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              Premium hospital workflow software for remote consultations, queue management,
              and secure digital records.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[Globe, Mail, MessageSquare].map((Icon, index) => (
                <a
                  key={`social-${index}`}
                  href="#"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-all duration-300 hover:scale-105 hover:border-blue-200 hover:text-[#153585]"
                  aria-label="Social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-semibold text-slate-900">{column.title}</p>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-600 transition-colors duration-200 hover:text-[#153585]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} MedLink Pro. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
