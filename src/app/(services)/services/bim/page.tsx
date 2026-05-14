import { DraftingCompass, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BIMServicePage() {
  return (
    <div className="space-y-12">
      <div>
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-tech-cyan/10 border border-tech-cyan/20 mb-6">
          <DraftingCompass className="w-5 h-5 text-tech-cyan" />
          <span className="text-sm font-bold tracking-wider uppercase text-tech-cyan">Service Specification</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          BIM Implementation & Modeling
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Transform your construction lifecycle with high-fidelity Building Information Modeling. 
          We specialize in comprehensive 3D, 4D, and 5D modeling from Level of Development (LOD) 100 through LOD 500, 
          enabling data-driven decision-making and precise clash detection before physical construction begins.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-xl font-bold text-foreground mb-4">Core Capabilities</h3>
          <ul className="space-y-4">
            {["Architectural & Structural 3D Modeling", "MEP Coordination & Clash Detection", "4D Construction Sequencing", "Quantity Take-off (5D)", "As-Built / Scan-to-BIM Models"].map((item, i) => (
              <li key={i} className="flex items-start text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-tech-cyan mr-3 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-8 rounded-2xl bg-[#0f172a] border border-tech-blue/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-tech-blue/10 blur-3xl rounded-full" />
          <h3 className="text-xl font-bold text-foreground mb-4 relative z-10">Software Expertise</h3>
          <div className="flex flex-wrap gap-2 relative z-10">
            {["Autodesk Revit", "Navisworks Manage", "Tekla Structures", "Civil 3D", "BIM 360", "InfraWorks"].map((tech, i) => (
              <span key={i} className="px-3 py-1 text-sm rounded bg-white/10 text-white border border-white/5">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-8 relative z-10">
            <p className="text-sm text-muted-foreground mb-4">Ready to integrate BIM into your workflow?</p>
            <Button className="w-full bg-tech-cyan text-slate-900 hover:bg-tech-cyan/90">
              Request a Technical Consultation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
