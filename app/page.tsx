import Image from "next/image"
import { ArrowRight, FileText, Download, Send } from "lucide-react"
import { SocialLinks } from "@/components/ui/social-links"
import { TechCarousel } from "@/components/ui/tech-carousel"
import { ClockBadge } from "@/components/ui/clock-badge"
import { NavDock } from "@/components/ui/nav-dock"
import { HorizontalScroll } from "@/components/ui/horizontal-scroll"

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
    name: "Phone",
    image: "https://api.iconify.design/simple-icons/whatsapp.svg?color=%2325D366",
    url: "tel:+923349895699",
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
  { name: "Bill.com", icon: "https://api.iconify.design/simple-icons/bill.svg?color=%23ED2024", color: "#ED2024" },
  { name: "Expensify", icon: "https://api.iconify.design/simple-icons/expensify.svg?color=%2303D47C", color: "#03D47C" },
  { name: "Hubdoc", icon: "https://api.iconify.design/simple-icons/stackbit.svg?color=%2300A0DC", color: "#00A0DC" },
  { name: "Dext", icon: "https://api.iconify.design/simple-icons/databricks.svg?color=%23FF6B35", color: "#FF6B35" },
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
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
                  Hello, I&apos;m Umer.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-zinc-400 font-light">Bookkeeping & Accounting Professional · Ex-EY</p>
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
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 md:mb-24 py-8 border-y border-zinc-800/50">
          <div className="flex flex-col gap-1 items-center sm:items-start text-center sm:text-left">
            <div className="text-3xl font-bold text-white tabular-nums tracking-tight">7+</div>
            <div className="text-sm text-zinc-500 font-mono">
              Years in Finance <span className="text-emerald-500 text-xs ml-1">(EY · Ijaz Group)</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-emerald-500 w-4/5 animate-pulse"></div>
            </div>
          </div>
          <div className="flex flex-col gap-1 items-center sm:items-start text-center sm:text-left">
            <div className="text-3xl font-bold text-white tabular-nums tracking-tight">50+</div>
            <div className="text-sm text-zinc-500 font-mono">Payroll Cycles Run</div>
            <div className="flex gap-0.5 mt-2 justify-center sm:justify-start">
              {[40, 80, 100, 100, 100].map((opacity, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-sm`}
                  style={{ backgroundColor: `rgba(16, 185, 129, ${opacity / 100})` }}
                ></div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1 items-center sm:items-start text-center sm:text-left">
            <div className="text-3xl font-bold text-white tabular-nums tracking-tight">Sage</div>
            <div className="text-sm text-zinc-500 font-mono">Intacct Certified Consultant</div>
            <div className="mt-2 text-xs text-zinc-600 font-mono">+ AI Data Analytics · LUMS CES</div>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="mb-16 md:mb-24 space-y-8 scroll-mt-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">Services & Engagements</h2>
            <a
              href="https://www.linkedin.com/in/umer-hanif-5b7ba1167"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 hover:text-white transition-colors flex items-center gap-1 group"
            >
              View profile <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <HorizontalScroll className="grid grid-flow-col auto-cols-[100%] sm:grid-flow-row sm:grid-cols-2 sm:auto-cols-auto gap-4 md:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none pb-4 sm:pb-0 scrollbar-hide">
            {[
              {
                logo: "https://api.iconify.design/simple-icons/quickbooks.svg?color=%232CA01C",
                title: "Monthly Bookkeeping & Reconciliations",
                badge: "Core Service",
                stat: "QB · Xero",
                statLabel: "ledger ops",
                description: "Full-cycle monthly bookkeeping for US, Canadian, and UK clients — daily transaction recording, bank and credit-card reconciliations, AP/AR management, and clean audit-ready books closed on time, every month.",
                tags: ["Recs · AP/AR", "Audit-Ready"],
                borderColor: "border-emerald-500/20"
              },
              {
                logo: "https://api.iconify.design/simple-icons/adp.svg?color=%23D0271D",
                title: "Payroll Processing",
                stat: "50+",
                statLabel: "employees",
                description: "End-to-end payroll for 50+ employees including tax withholdings, statutory deductions, and on-time disbursements. Hands-on with ADP, Gusto, and in-platform payroll across multi-entity organizations.",
                tags: ["ADP · Gusto", "Multi-Entity"],
                borderColor: "border-red-500/20"
              },
              {
                logo: "https://api.iconify.design/simple-icons/sage.svg?color=%2300DC00",
                title: "Month-End Close & Financials",
                badge: "Sage Intacct",
                stat: "Close",
                statLabel: "+ reporting",
                description: "Lead month-end and year-end close for multi-entity organizations — accruals, reconciliations, consolidated financial statements, and KPI dashboards delivered to leadership with clear, decision-ready commentary.",
                tags: ["Multi-Entity", "KPI Dashboards"],
                borderColor: "border-green-500/20"
              },
              {
                logo: "https://api.iconify.design/simple-icons/microsoftexcel.svg?color=%23217346",
                title: "Budgeting & Variance Reporting",
                stat: "Budgets",
                statLabel: "+ KPIs",
                description: "Build and maintain rolling budgets, variance reports, and profitability analysis by client, department, and service line — surfacing margin risks and cost-saving opportunities for non-financial stakeholders.",
                tags: ["Rolling Budgets", "Profitability"],
                borderColor: "border-blue-500/20"
              }
            ].map((project, i) => (
              <div key={i} className="glass-card rounded-2xl overflow-hidden h-full snap-start">
                <div className="p-6 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-14 h-14 rounded-xl glass-card-icon flex items-center justify-center border ${project.borderColor}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={project.logo} alt={project.title} width={32} height={32} className="w-8 h-8" />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-white font-semibold text-sm">{project.stat}</span>
                      <span className="text-xs text-zinc-400">{project.statLabel}</span>
                    </div>
                  </div>
                  <div className="flex-grow mb-4">
                    <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                      {project.title}
                      {project.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-medium border border-emerald-500/20">
                          {project.badge}
                        </span>
                      )}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-zinc-500 font-mono border-t border-zinc-700/50 pt-4">
                    {project.tags.map((tag, j) => (
                      <span key={j}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </HorizontalScroll>
        </section>

        {/* Work Experience */}
        <section className="mb-16 md:mb-24">
          <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-widest mb-6">Where I&apos;ve Worked</h2>
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6 md:p-8">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {[
                {
                  name: "The Ijaz Group",
                  role: "Sr. Finance Associate",
                  period: "Jan 2025 - Present",
                  url: "#",
                  logo: "/ijaz.svg",
                  bg: "bg-zinc-900"
                },
                {
                  name: "ABL Asset Mgmt",
                  role: "Accounts Executive",
                  period: "Jul 2021 - Jun 2022",
                  url: "https://www.ablfunds.com",
                  logo: "/abl.png",
                  bg: "bg-white"
                },
                {
                  name: "Fundo Loans (AU)",
                  role: "Credit Analyst",
                  period: "Aug 2020 - Feb 2021",
                  url: "#",
                  initials: "FL",
                  bg: "bg-gradient-to-br from-orange-500 to-red-700"
                },
                {
                  name: "EY Ford Rhodes",
                  role: "Consultant · Advisory",
                  period: "Sep 2019 - Jul 2020",
                  url: "https://www.ey.com",
                  logo: "/ey.png",
                  bg: "bg-white"
                },
                {
                  name: "Allied Solutions (UK)",
                  role: "Trainee Accountant",
                  period: "Jan 2019 - Jun 2019",
                  url: "#",
                  initials: "AS",
                  bg: "bg-gradient-to-br from-blue-600 to-blue-900"
                },
                {
                  name: "EY Ford Rhodes",
                  role: "Audit Intern",
                  period: "Aug 2018 - Oct 2018",
                  url: "https://www.ey.com",
                  logo: "/ey.png",
                  bg: "bg-white"
                }
              ].map((company, i) => (
                <a
                  key={i}
                  href={company.url}
                  target={company.url === "#" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-xl bg-zinc-800/30 border border-zinc-700/30 hover:border-zinc-600 transition-colors"
                >
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border border-zinc-700/50 overflow-hidden shrink-0 ${company.bg}`}>
                    {company.logo ? (
                      <Image src={company.logo} alt={company.name} width={40} height={40} className="w-full h-full object-contain p-1" />
                    ) : (
                      <span className="text-white text-[10px] sm:text-xs font-bold tracking-tight">{company.initials}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-white font-medium text-xs sm:text-sm truncate">{company.name}</div>
                    <div className="text-[10px] sm:text-xs text-zinc-500 truncate">{company.role} · {company.period}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16 md:mb-24">
          <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-widest mb-6">Tools & Platforms</h2>
          <TechCarousel techs={techStack} />
        </section>

        {/* CTA Section */}
        <section id="contact" className="border-t border-zinc-900 pt-12 pb-8 scroll-mt-24">
          <div className="flex flex-col items-center text-center gap-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Let&apos;s work together</h2>
              <p className="text-zinc-400">Available remotely for US and Canadian businesses — bookkeeping, payroll, and month-end close engagements.</p>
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
