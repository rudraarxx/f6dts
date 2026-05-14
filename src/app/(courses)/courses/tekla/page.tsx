import Link from "next/link";
import { Layers, CheckCircle2, Clock, Users, Calendar, ArrowRight } from "lucide-react";

const syllabusModules = [
  {
    title: "Module 1: Introduction & Basic Modeling",
    topics: ["Tekla UI and View Control", "Grid Creation and Modification", "Modeling Steel Columns, Beams, and Bracings", "Concrete Elements Fundamentals"]
  },
  {
    title: "Module 2: Connections & Detailing",
    topics: ["System Components (Standard Connections)", "Custom Components Creation", "Welding & Bolting Principles", "Cuts, Fittings, and Edge Chamfers"]
  },
  {
    title: "Module 3: Numbering & Reports",
    topics: ["Numbering Settings and Logic", "Generating Material Take-offs", "Clash Checking", "Phasing and Lotting"]
  },
  {
    title: "Module 4: Drawing Generation",
    topics: ["Assembly and Part Drawings", "General Arrangement (GA) Drawings", "Drawing Layouts and Templates", "Exporting CNC Data and NC Files"]
  }
];

export default function TeklaCoursePage() {
  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-tech-blue/10 border border-tech-blue/20 mb-6">
          <Layers className="w-5 h-5 text-tech-blue" />
          <span className="text-sm font-bold tracking-wider uppercase text-tech-blue">Course Syllabus</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Tekla Structures Detailing
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Specialized training in steel and concrete detailing. Learn to create highly constructible 3D models and automate the generation of fabrication drawings and CNC data.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Syllabus Content */}
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-2xl font-bold text-foreground">Curriculum Breakdown</h2>
          
          <div className="space-y-6">
            {syllabusModules.map((module, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-tech-blue/20 text-tech-blue flex items-center justify-center text-sm mr-3">
                    {i + 1}
                  </span>
                  {module.title}
                </h3>
                <ul className="space-y-3 pl-11">
                  {module.topics.map((topic, j) => (
                    <li key={j} className="flex items-start text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-tech-blue mr-3 shrink-0 mt-1" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Course Metadata & Enrollment */}
        <div className="lg:col-span-1">
          <div className="p-6 rounded-2xl bg-[#0f172a] border border-tech-blue/20 shadow-xl sticky top-28">
            <h3 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-4">Course Details</h3>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Target Audience</p>
                <div className="flex items-center text-foreground font-medium text-sm">
                  <Users className="w-4 h-4 mr-2 text-tech-blue" />
                  Structural Engineers, Detailers
                </div>
              </div>
              
              <div>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Duration</p>
                <div className="flex items-center text-foreground font-medium text-sm">
                  <Clock className="w-4 h-4 mr-2 text-tech-blue" />
                  60 Hours (6 Weeks)
                </div>
              </div>
              
              <div>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Next Batch</p>
                <div className="flex items-center text-foreground font-medium text-sm">
                  <Calendar className="w-4 h-4 mr-2 text-tech-blue" />
                  Starting 1st next month
                </div>
              </div>

              <div>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-2">Certification</p>
                <span className="px-2.5 py-1 text-xs rounded bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 font-bold tracking-wide uppercase">
                  Included
                </span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <Link 
                href="/#contact"
                className="flex items-center justify-center w-full px-4 py-3 font-medium rounded-md bg-tech-blue text-white hover:bg-tech-blue/90 transition-all"
              >
                Enroll Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <p className="text-xs text-muted-foreground text-center mt-3">
                Pre-requisite: Basic structural knowledge
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
