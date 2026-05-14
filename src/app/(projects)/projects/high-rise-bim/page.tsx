import Link from "next/link";
import { ArrowLeft, Building2, Calendar, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HighRiseBIMCaseStudy() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] flex items-end pb-12">
        <div className="absolute inset-0 bg-slate-950">
          <div className="absolute inset-0 bg-grid-technical opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link href="/projects" className="inline-flex items-center text-sm font-medium text-tech-cyan hover:text-tech-cyan/80 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Portfolio
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded bg-tech-cyan/20 text-tech-cyan border border-tech-cyan/30">
              BIM Coordination
            </span>
            <span className="text-muted-foreground text-sm font-medium">Completed 2023</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
            Commercial High-Rise Coordination
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Delivering clash-free LOD 400 models for a 45-story commercial tower, saving an estimated 15% in rework costs.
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
                Skyline Developers required a highly coordinated model for their new 45-story commercial complex in the downtown technical district. 
                The primary challenge was the dense concentration of MEP (Mechanical, Electrical, Plumbing) systems required for the high-tech tenant spaces, 
                which had to be routed through an architecturally complex structural frame without compromising ceiling heights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Methodology</h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                f6 Design implemented a rigorous BIM execution plan utilizing Autodesk Navisworks for federated model coordination.
                We hosted bi-weekly clash detection workshops with all sub-contractors, resolving over 1,200 hard clashes in the virtual environment before any concrete was poured.
              </p>
              <ul className="space-y-4">
                {[
                  "Developed LOD 400 structural and MEP models.",
                  "Automated clash detection resulting in zero on-site structural conflicts.",
                  "Generated precise 4D construction sequencing to optimize crane usage.",
                  "Delivered comprehensive As-Built models for facility management."
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-tech-cyan mr-3 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">The Result</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                By resolving conflicts virtually, the project schedule was accelerated by 3 weeks. The client reported an estimated 15% reduction in anticipated rework costs. 
                The final LOD 500 model now serves as the primary digital twin for the building&apos;s facility management team.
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
                    <Building2 className="w-4 h-4 mr-2 text-tech-cyan" />
                    Skyline Developers
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Scale</p>
                  <p className="text-foreground font-medium">45 Stories / 1.2M sq.ft</p>
                </div>
                
                <div>
                  <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Duration</p>
                  <div className="flex items-center text-foreground font-medium">
                    <Calendar className="w-4 h-4 mr-2 text-tech-cyan" />
                    14 Months
                  </div>
                </div>

                <div>
                  <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-2">Software Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {["Revit", "Navisworks", "BIM 360", "Dynamo"].map(tech => (
                      <span key={tech} className="px-2 py-1 text-xs rounded bg-white/5 text-slate-300 border border-white/10">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-sm text-muted-foreground mb-4">Have a similar project?</p>
                <Button className="w-full bg-tech-cyan text-slate-900 hover:bg-tech-cyan/90">
                  Discuss Your Project
                </Button>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
