import Image from "next/image"
import { ArrowRight, FileText, Download, Send } from "lucide-react"
import { SocialLinks } from "@/components/ui/social-links"
import { TechCarousel } from "@/components/ui/tech-carousel"
import { ClockBadge } from "@/components/ui/clock-badge"
import { NavDock } from "@/components/ui/nav-dock"

const socials = [
  {
    name: "LinkedIn",
    image: "https://api.iconify.design/simple-icons/linkedin.svg?color=%230A66C2",
    url: "https://www.linkedin.com/in/umer-hanif-5b7ba1167",
    color: "#0A66C2"
  },
  {
    name: "Email",
    image: "https://api.iconify.design/simple-icons/gmail.svg?color=%23EA4335",
    url: "mailto:umeration@gmail.com",
    color: "#EA4335"
  },
  {
    name: "WhatsApp",
    image: "https://api.iconify.design/simple-icons/whatsapp.svg?color=%2325D366",
    url: "https://wa.me/923349895699",
    color: "#25D366"
  },
]

const techStack = [
  { name: "QuickBooks", icon: "https://api.iconify.design/simple-icons/quickbooks.svg?color=%232CA01C", color: "#2CA01C" },
  { name: "Xero", icon: "https://api.iconify.design/simple-icons/xero.svg?color=%2313B5EA", color: "#13B5EA" },
  { name: "Sage Intacct", icon: "https://api.iconify.design/simple-icons/sage.svg?color=%2300DC00", color: "#00DC00" },
  { name: "Microsoft Excel", icon: "https://api.iconify.design/simple-icons/microsoftexcel.svg?color=%23217346", color: "#217346" },
  { name: "Power BI", icon: "https://api.iconify.design/simple-icons/powerbi.svg?color=%23F2C811", color: "#F2C811" },
  { name: "Google Sheets", icon: "https://api.iconify.design/simple-icons/googlesheets.svg?color=%2334A853", color: "#34A853" },
  { name: "ADP", icon: "https://api.iconify.design/simple-icons/adp.svg?color=%23D0271D", color: "#D0271D" },
  { name: "Gusto", icon: "https://api.iconify.design/simple-icons/gusto.svg?color=%23F45D48", color: "#F45D48" },
  { name: "Expensify", icon: "https://api.iconify.design/simple-icons/expensify.svg?color=%2303D47C", color: "#03D47C" },
  { name: "Slack", icon: "https://api.iconify.design/simple-icons/slack.svg?color=%234A154B", color: "#4A154B" },
  { name: "Microsoft 365", icon: "https://api.iconify.design/simple-icons/microsoftoffice.svg?color=%23D83B01", color: "#D83B01" },
]

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-no-repeat bg-center bg-cover opacity-[0.03] invert"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-emerald-500/10 rounded-full blur-[80px] md:blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-blue-500/10 rounded-full blur-[80px] md:blur-[120px]"></div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-3xl mx-auto px-6 py-12 md:py-24 mb-32">

        {/* Header / Hero */}
        <header className="flex flex-col-reverse md:flex-row justify-between items-center gap-6 md:gap-8 mb-16 md:mb-24">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="space-y-2">
              <ClockBadge />
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-2">
                Hello, I&apos;m Umer.
              </h1>
              <p className="text-lg sm:text-xl text-zinc-300 text-balance">
                Bookkeeping & Accounting Professional, <span className="whitespace-nowrap">ex-EY</span>
              </p>
            </div>
            <p className="text-zinc-400 leading-relaxed max-w-lg text-base md:text-lg">
              Remote bookkeeping, payroll, and month-end close for US and Canadian businesses.
              7+ years across QuickBooks, Xero, and Sage Intacct — keeping books clean, payroll on time,
              and financials decision-ready. Available with EST and PST overlap hours.
            </p>

            {/* Social Links Component */}
            <div className="pt-2 flex justify-center md:justify-start">
              <SocialLinks socials={socials} className="justify-start" />
            </div>
          </div>

          <div className="relative w-36 sm:w-44 md:w-56 shrink-0 glitch-wrapper">
            <Image
              src="/umer-hanif.jpeg"
              alt="Umer Hanif"
              width={224}
              height={224}
              priority
              className="glitch-img w-full h-auto object-contain"
              style={{
                opacity: 0.85,
                WebkitMaskImage: 'radial-gradient(ellipse at center 40%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0.2) 65%, transparent 80%)',
                maskImage: 'radial-gradient(ellipse at center 40%, rgba(0,0,0,1) 20%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0.2) 65%, transparent 80%)'
              }}
            />
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center 40%, transparent 10%, rgba(5,5,5,0.3) 40%, rgba(5,5,5,0.7) 65%, rgb(5,5,5) 90%)'
              }}
            ></div>
          </div>
        </header>

        {/* Stats Row */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 mb-16 md:mb-24 py-8 border-y border-zinc-800/50">
          {[
            { value: "7+", label: "Years in finance", detail: "EY, ABL, The Ijaz Group" },
            { value: "50+", label: "Employees on payroll", detail: "Multi-entity, ADP and Gusto" },
            { value: "Sage", label: "Intacct Certified Consultant", detail: "AI Data Analytics, LUMS CES" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 items-center sm:items-start text-center sm:text-left">
              <div className="text-3xl font-bold text-white tabular-nums tracking-tight">{stat.value}</div>
              <div className="text-sm text-zinc-300">{stat.label}</div>
              <div className="text-xs text-zinc-500">{stat.detail}</div>
            </div>
          ))}
        </section>

        {/* Featured Projects */}
        <section id="projects" className="mb-16 md:mb-24 scroll-mt-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">Services</h2>
            <a
              href="https://www.linkedin.com/in/umer-hanif-5b7ba1167"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 hover:text-white transition-colors flex items-center gap-1 group"
            >
              View profile <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {[
              {
                logo: "https://api.iconify.design/simple-icons/quickbooks.svg?color=%232CA01C",
                title: "Monthly Bookkeeping & Reconciliations",
                description: "Full-cycle monthly bookkeeping for US, Canadian, and UK clients — daily transaction recording, bank and credit-card reconciliations, AP/AR management, and clean audit-ready books closed on time, every month.",
                tags: ["Recs · AP/AR", "Audit-Ready"],
              },
              {
                logo: "https://api.iconify.design/simple-icons/adp.svg?color=%23D0271D",
                title: "Payroll Processing",
                description: "End-to-end payroll for 50+ employees including tax withholdings, statutory deductions, and on-time disbursements. Hands-on with ADP, Gusto, and in-platform payroll across multi-entity organizations.",
                tags: ["ADP · Gusto", "Multi-Entity"],
              },
              {
                logo: "https://api.iconify.design/simple-icons/sage.svg?color=%2300DC00",
                title: "Month-End Close & Financials",
                description: "Lead month-end and year-end close for multi-entity organizations — accruals, reconciliations, consolidated financial statements, and KPI dashboards delivered to leadership with clear, decision-ready commentary.",
                tags: ["Multi-Entity", "KPI Dashboards"],
              },
              {
                logo: "https://api.iconify.design/simple-icons/microsoftexcel.svg?color=%23217346",
                title: "Budgeting & Variance Reporting",
                description: "Build and maintain rolling budgets, variance reports, and profitability analysis by client, department, and service line — surfacing margin risks and cost-saving opportunities for non-financial stakeholders.",
                tags: ["Rolling Budgets", "Profitability"],
              }
            ].map((service) => (
              <div key={service.title} className="glass-card rounded-2xl overflow-hidden h-full">
                <div className="p-6 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={service.logo} alt="" width={28} height={28} className="w-7 h-7" />
                  </div>
                  <div className="flex-grow mb-4">
                    <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">{service.description}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-zinc-500 border-t border-zinc-700/50 pt-4">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Work Experience */}
        <section className="mb-16 md:mb-24">
          <h2 className="text-2xl font-bold text-white mb-8">Where I&apos;ve Worked</h2>
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-4 sm:p-6 md:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {[
                {
                  name: "The Ijaz Group",
                  role: "Sr. Finance Associate",
                  period: "Jan 2025 – Present",
                  url: "#",
                  logo: "/ijaz.svg",
                  bg: "bg-zinc-900"
                },
                {
                  name: "ABL Asset Mgmt",
                  role: "Accounts Executive",
                  period: "Jul 2021 – Jun 2022",
                  url: "https://www.ablfunds.com",
                  logo: "/abl.png",
                  bg: "bg-white"
                },
                {
                  name: "Fundo Loans (AU)",
                  role: "Credit Analyst",
                  period: "Aug 2020 – Feb 2021",
                  url: "#",
                  initials: "FL",
                  bg: "bg-gradient-to-br from-orange-500 to-red-700"
                },
                {
                  name: "EY Ford Rhodes",
                  role: "Advisory Consultant",
                  period: "Sep 2019 – Jul 2020",
                  url: "https://www.ey.com",
                  logo: "/ey.png",
                  bg: "bg-white"
                },
                {
                  name: "Allied Solutions (UK)",
                  role: "Trainee Accountant",
                  period: "Jan 2019 – Jun 2019",
                  url: "#",
                  initials: "AS",
                  bg: "bg-gradient-to-br from-blue-600 to-blue-900"
                },
                {
                  name: "EY Ford Rhodes",
                  role: "Audit Intern",
                  period: "Aug 2018 – Oct 2018",
                  url: "https://www.ey.com",
                  logo: "/ey.png",
                  bg: "bg-white"
                }
              ].map((company, i) => {
                const Tag = company.url === "#" ? "div" : "a"
                return (
                <Tag
                  key={i}
                  {...(Tag === "a" ? { href: company.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`flex items-center gap-3 sm:gap-4 p-3 rounded-xl bg-zinc-800/30 border border-zinc-700/30 transition-colors ${Tag === "a" ? "hover:border-zinc-600" : ""}`}
                >
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border border-zinc-700/50 overflow-hidden shrink-0 ${company.bg}`}>
                    {company.logo ? (
                      <Image src={company.logo} alt={company.name} width={40} height={40} className="w-full h-full object-contain p-1" />
                    ) : (
                      <span className="text-white text-[10px] sm:text-xs font-bold tracking-tight">{company.initials}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-white font-medium text-sm truncate">{company.name}</div>
                    <div className="text-xs text-zinc-400 truncate">{company.role}</div>
                    <div className="text-xs text-zinc-500 tabular-nums">{company.period}</div>
                  </div>
                </Tag>
                )
              })}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16 md:mb-24">
          <h2 className="text-2xl font-bold text-white mb-8">Tools & Platforms</h2>
          <TechCarousel techs={techStack} />
        </section>

        {/* CTA Section */}
        <section id="contact" className="border-t border-zinc-900 pt-12 pb-8 scroll-mt-24">
          <div className="flex flex-col items-center text-center gap-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Let&apos;s work together</h2>
              <p className="text-zinc-400 text-balance">Available remotely for US and Canadian businesses: bookkeeping, payroll, and month-end close.</p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 w-full sm:w-auto">
              <a
                href="/Muhammad_Umer_Hanif_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-2.5 rounded-lg border border-zinc-700 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors text-sm font-medium flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" /> Read CV
              </a>
              <a
                href="/Muhammad_Umer_Hanif_CV.pdf"
                download="Muhammad_Umer_Hanif_CV.pdf"
                className="w-full sm:w-auto px-8 py-2.5 rounded-lg border border-zinc-700 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors text-sm font-medium flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Download CV
              </a>
              <a
                href="mailto:umeration@gmail.com"
                className="w-full sm:w-auto px-8 py-2.5 rounded-lg bg-white text-black hover:bg-zinc-200 transition-colors text-sm font-medium flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Contact Me
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Navigation Dock */}
      <NavDock />
    </div>
  )
}
