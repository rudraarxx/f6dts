import { Building2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EngineeringServicePage() {
  return (
    <div className="space-y-12">
      <div>
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-tech-blue/10 border border-tech-blue/20 mb-6">
          <Building2 className="w-5 h-5 text-tech-blue" />
          <span className="text-sm font-bold tracking-wider uppercase text-tech-blue">Service Specification</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Structural & Civil Engineering
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Precision-driven engineering solutions that ensure maximum structural integrity while optimizing material usage. 
          Our designs strictly adhere to international codes and standards, delivering safe, sustainable, and highly efficient architectural foundations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-xl font-bold text-foreground mb-4">Core Capabilities</h3>
          <ul className="space-y-4">
            {["Foundation & Retaining Wall Design", "Steel & Concrete Detailing", "Dynamic Load & Seismic Analysis", "Value Engineering", "Code Compliance & Permitting"].map((item, i) => (
              <li key={i} className="flex items-start text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-tech-blue mr-3 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-8 rounded-2xl bg-[#0f172a] border border-tech-cyan/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-tech-cyan/10 blur-3xl rounded-full" />
          <h3 className="text-xl font-bold text-foreground mb-4 relative z-10">Analysis Software</h3>
          <div className="flex flex-wrap gap-2 relative z-10">
            {["ETABS", "SAP2000", "SAFE", "STAAD.Pro", "AutoCAD", "Revit Structure"].map((tech, i) => (
              <span key={i} className="px-3 py-1 text-sm rounded bg-white/10 text-white border border-white/5">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-8 relative z-10">
            <p className="text-sm text-muted-foreground mb-4">Require specialized structural analysis?</p>
            <Button className="w-full bg-tech-blue text-white hover:bg-tech-blue/90">
              Request a Technical Consultation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
