import Link from "next/link";
import { Compass, CheckCircle2, Clock, Users, Calendar, ArrowRight } from "lucide-react";

const syllabusModules = [
  {
    title: "Module 1: Interface & Data Importing",
    topics: ["Understanding the Civil 3D Workspace", "Importing Survey Data and Points", "Creating and Editing Point Groups", "Surface Creation from Point Data"]
  },
  {
    title: "Module 2: Alignments & Profiles",
    topics: ["Creating Horizontal Alignments", "Designing Profile Views", "Creating Surface and Layout Profiles", "Super-elevation Fundamentals"]
  },
  {
    title: "Module 3: Corridor Modeling",
    topics: ["Creating Assemblies and Sub-assemblies", "Building Basic and Complex Corridors", "Creating Corridor Surfaces", "Extracting Corridor Solids"]
  },
  {
    title: "Module 4: Pipe Networks & Grading",
    topics: ["Gravity Pipe Networks Layout", "Pressure Pipe Networks", "Feature Lines and Grading Tools", "Volume Calculations and Earthwork"]
  }
];

export default function Civil3DCoursePage() {
  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 mb-6">
          <Compass className="w-5 h-5 text-amber-500" />
          <span className="text-sm font-bold tracking-wider uppercase text-amber-500">Course Syllabus</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
          Civil 3D Infrastructure Design
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Design and document civil infrastructure projects with efficiency. This course covers terrain modeling, corridor design, and pipe networks for comprehensive land development.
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
                  <span className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center text-sm mr-3">
                    {i + 1}
                  </span>
                  {module.title}
                </h3>
                <ul className="space-y-3 pl-11">
                  {module.topics.map((topic, j) => (
                    <li key={j} className="flex items-start text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 mr-3 shrink-0 mt-1" />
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
          <div className="p-6 rounded-2xl bg-[#0f172a] border border-amber-500/20 shadow-xl sticky top-28">
            <h3 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-4">Course Details</h3>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Target Audience</p>
                <div className="flex items-center text-foreground font-medium text-sm">
                  <Users className="w-4 h-4 mr-2 text-amber-500" />
                  Civil Engineers, Surveyors
                </div>
              </div>
              
              <div>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Duration</p>
                <div className="flex items-center text-foreground font-medium text-sm">
                  <Clock className="w-4 h-4 mr-2 text-amber-500" />
                  45 Hours (5 Weeks)
                </div>
              </div>
              
              <div>
                <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Next Batch</p>
                <div className="flex items-center text-foreground font-medium text-sm">
                  <Calendar className="w-4 h-4 mr-2 text-amber-500" />
                  Starting 10th next month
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
                className="flex items-center justify-center w-full px-4 py-3 font-medium rounded-md bg-amber-500 text-slate-900 hover:bg-amber-600 transition-all"
              >
                Enroll Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
