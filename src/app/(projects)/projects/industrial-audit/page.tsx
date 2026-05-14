import Link from "next/link";
import { ArrowLeft, Factory, Calendar, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function IndustrialAuditCaseStudy() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] flex items-end pb-12">
        <div className="absolute inset-0 bg-slate-950">
          <div className="absolute inset-0 bg-grid-technical opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link href="/projects" className="inline-flex items-center text-sm font-medium text-amber-500 hover:text-amber-400 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Portfolio
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded bg-amber-500/20 text-amber-500 border border-amber-500/30">
              Structural Audit
            </span>
            <span className="text-muted-foreground text-sm font-medium">Completed 2024</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
            Heavy Industrial Plant Assessment
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Comprehensive non-destructive testing and retrofitting strategy for a 30-year-old manufacturing facility.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Main Narrative */}
          <div className="flex-1 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">The Challenge</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Global Manufacturing Corp required a critical safety and capacity assessment of their primary fabrication plant, built in 1994. 
                They planned to install new, significantly heavier automated machinery on the second floor, and needed absolute certainty regarding the existing structural integrity and load-bearing capacity.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Methodology</h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                f6 Design deployed a specialized audit team to conduct exhaustive Non-Destructive Testing (NDT) across the facility without disrupting ongoing manufacturing operations.
              </p>
              <ul className="space-y-4">
                {[
                  "Conducted Ultrasonic Pulse Velocity (UPV) tests on all primary load-bearing columns.",
                  "Performed extensive core extraction and carbonation testing to assess rebar degradation.",
                  "Developed a finite element model (FEM) in ETABS to simulate the new machinery loads.",
                  "Designed targeted carbon fiber (CFRP) retrofitting systems for weakened shear walls."
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-amber-500 mr-3 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">The Result</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Our detailed assessment identified localized micro-cracking that posed a long-term risk. 
                By implementing our targeted CFRP retrofitting strategy, the client increased the floor&apos;s load capacity by 25% for a fraction of the cost of traditional steel jacketing. 
                The new machinery was safely installed, and the facility&apos;s certified lifespan was extended by 15 years.
              </p>
            </section>
          </div>

          {/* Project Metadata Sidebar */}
          <aside className="w-full lg:w-80 shrink-0">
            <div className="p-6 rounded-2xl bg-[#0f172a] border border-white/10 shadow-xl sticky top-28">
              <h3 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-4">Project Details</h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Client</p>
                  <div className="flex items-center text-foreground font-medium">
                    <Factory className="w-4 h-4 mr-2 text-amber-500" />
                    Global Manufacturing Corp
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Scale</p>
                  <p className="text-foreground font-medium">Heavy Industrial / 450k sq.ft</p>
                </div>
                
                <div>
                  <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Duration</p>
                  <div className="flex items-center text-foreground font-medium">
                    <Calendar className="w-4 h-4 mr-2 text-amber-500" />
                    3 Months (Assessment)
                  </div>
                </div>

                <div>
                  <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-2">Techniques Used</p>
                  <div className="flex flex-wrap gap-2">
                    {["NDT", "UPV", "ETABS", "CFRP Design"].map(tech => (
                      <span key={tech} className="px-2 py-1 text-xs rounded bg-white/5 text-slate-300 border border-white/10">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-sm text-muted-foreground mb-4">Need your structure assessed?</p>
                <Button className="w-full bg-amber-500 text-slate-900 hover:bg-amber-600">
                  Request an Audit
                </Button>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
