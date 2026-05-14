import { FileCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PMServicePage() {
  return (
    <div className="space-y-12">
      <div>
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20 mb-6">
          <FileCheck className="w-5 h-5 text-primary" />
          <span className="text-sm font-bold tracking-wider uppercase text-primary">Service Specification</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Project Management
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          End-to-end technical oversight coordinating between architecture, engineering, and construction teams. 
          We ensure your project is delivered on time, within budget, and to the highest quality standards by applying rigorous 
          control methodologies and proactive risk management.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-xl font-bold text-foreground mb-4">Core Capabilities</h3>
          <ul className="space-y-4">
            {["Tender & Contract Administration", "Cost Estimation & Control", "Site Supervision & Quality Assurance", "Vendor & Stakeholder Coordination", "Risk Mitigation Strategies"].map((item, i) => (
              <li key={i} className="flex items-start text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-8 rounded-2xl bg-[#0f172a] border border-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
          <h3 className="text-xl font-bold text-foreground mb-4 relative z-10">Management Focus</h3>
          <div className="flex flex-wrap gap-2 relative z-10">
            {["Primavera P6", "MS Project", "Procore", "Agile Methodologies", "Lean Construction"].map((tech, i) => (
              <span key={i} className="px-3 py-1 text-sm rounded bg-white/10 text-white border border-white/5">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-8 relative z-10">
            <p className="text-sm text-muted-foreground mb-4">Need expert oversight on your next build?</p>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Request a PM Consultation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
