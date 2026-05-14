import Link from "next/link";
import { Building2, DraftingCompass, ShieldCheck, FileCheck, ArrowRight } from "lucide-react";

const servicesList = [
  {
    title: "Engineering Design",
    description: "Precision-driven structural and civil engineering solutions ensuring structural integrity and compliance with international standards.",
    icon: Building2,
    href: "/services/engineering",
    features: ["Foundation Design", "Steel Detailing", "Load Analysis", "Code Compliance"]
  },
  {
    title: "BIM Implementation",
    description: "Transform your workflow with comprehensive Building Information Modeling from LOD 100 through LOD 500.",
    icon: DraftingCompass,
    href: "/services/bim",
    features: ["Clash Detection", "4D Scheduling", "LOD 500 Modeling", "As-Built Creation"]
  },
  {
    title: "Structural Audit",
    description: "Rigorous assessment and analysis of existing structures to guarantee safety, longevity, and code compliance.",
    icon: ShieldCheck,
    href: "/services/audit",
    features: ["Non-Destructive Testing", "Seismic Evaluation", "Retrofitting", "Condition Assessment"]
  },
  {
    title: "Project Management",
    description: "End-to-end technical oversight coordinating between architecture, engineering, and construction teams.",
    icon: FileCheck,
    href: "/services/pm",
    features: ["Cost Estimation", "Contract Administration", "Site Supervision", "Quality Assurance"]
  }
];

export default function ServicesIndexPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
          Professional Engineering Services
        </h1>
        <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
          At f6 Design, we bridge the gap between complex architectural vision and structural reality. 
          Our suite of technical services is designed to support the entire lifecycle of a construction project, 
          from initial drafting to final structural audits.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {servicesList.map((service, idx) => (
          <Link 
            key={idx} 
            href={service.href}
            className="flex flex-col p-6 rounded-2xl bg-[#0f172a] border border-white/5 hover:border-white/20 transition-all duration-300 group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-tech-cyan/30 group-hover:bg-tech-cyan/10 transition-colors">
                <service.icon className="w-6 h-6 text-muted-foreground group-hover:text-tech-cyan transition-colors" />
              </div>
              <h2 className="text-xl font-bold text-foreground group-hover:text-white transition-colors">
                {service.title}
              </h2>
            </div>
            
            <p className="text-muted-foreground mb-6 flex-1">
              {service.description}
            </p>
            
            <ul className="space-y-2 mb-8">
              {service.features.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-center text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-tech-cyan/50 mr-3" />
                  {feature}
                </li>
              ))}
            </ul>
            
            <div className="mt-auto flex items-center text-sm font-semibold text-tech-cyan uppercase tracking-wider">
              View Specifications
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
