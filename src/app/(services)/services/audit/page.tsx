import { ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AuditServicePage() {
  return (
    <div className="space-y-12">
      <div>
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 mb-6">
          <ShieldCheck className="w-5 h-5 text-amber-500" />
          <span className="text-sm font-bold tracking-wider uppercase text-amber-500">Service Specification</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Structural Audit & Assessment
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Comprehensive health checks for your physical assets. We utilize advanced non-destructive testing methodologies 
          to identify hidden vulnerabilities, assess remaining structural lifespan, and provide actionable retrofitting strategies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-xl font-bold text-foreground mb-4">Core Capabilities</h3>
          <ul className="space-y-4">
            {["Non-Destructive Testing (NDT)", "Seismic Vulnerability Assessment", "Material Deterioration Analysis", "Load Bearing Capacity Tests", "Retrofitting & Rehabilitation Design"].map((item, i) => (
              <li key={i} className="flex items-start text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-amber-500 mr-3 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-8 rounded-2xl bg-[#0f172a] border border-amber-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full" />
          <h3 className="text-xl font-bold text-foreground mb-4 relative z-10">Testing Methodology</h3>
          <div className="flex flex-wrap gap-2 relative z-10">
            {["Rebound Hammer", "Ultrasonic Pulse Velocity", "Core Extraction", "Carbonation Testing", "Half-Cell Potential"].map((tech, i) => (
              <span key={i} className="px-3 py-1 text-sm rounded bg-white/10 text-white border border-white/5">
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-8 relative z-10">
            <p className="text-sm text-muted-foreground mb-4">Ensure the safety of your structure.</p>
            <Button className="w-full bg-amber-500 text-slate-900 hover:bg-amber-600">
              Request an Audit Consultation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
