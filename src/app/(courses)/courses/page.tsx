import Link from "next/link";
import { Box, Layers, Compass, ArrowRight, Clock, Users } from "lucide-react";

const coursesList = [
  {
    title: "Revit Architecture & Structure",
    description: "Master the industry standard for Building Information Modeling. From basic UI navigation to complex family creation and LOD 400 detailing.",
    icon: Box,
    href: "/courses/revit",
    audience: "Architects, Draftsmen, Civil Students",
    duration: "40 Hours",
    level: "Beginner to Intermediate",
    color: "tech-cyan"
  },
  {
    title: "Tekla Structures",
    description: "Specialized training in steel and concrete detailing. Learn to create highly constructible 3D models and automated fabrication drawings.",
    icon: Layers,
    href: "/courses/tekla",
    audience: "Structural Engineers, Detailers",
    duration: "60 Hours",
    level: "Advanced",
    color: "tech-blue"
  },
  {
    title: "Civil 3D Infrastructure",
    description: "Design and document civil infrastructure projects. Cover terrain modeling, corridor design, and pipe networks for land development.",
    icon: Compass,
    href: "/courses/civil3d",
    audience: "Civil Engineers, Surveyors",
    duration: "45 Hours",
    level: "Intermediate",
    color: "amber-500"
  }
];

export default function CoursesIndexPage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
          BIM Training Academy
        </h1>
        <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
          Upgrade your technical skills with our industry-aligned curriculum. Taught by practicing engineers, 
          our courses bridge the gap between academic theory and practical software application in the AEC industry.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {coursesList.map((course, idx) => (
          <Link 
            key={idx} 
            href={course.href}
            className="flex flex-col p-6 rounded-2xl bg-[#0f172a] border border-white/5 hover:border-white/20 transition-all duration-300 group relative overflow-hidden"
          >
            {/* Hover accent background */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-${course.color}/5 blur-3xl rounded-full group-hover:bg-${course.color}/10 transition-colors pointer-events-none`} />

            <div className="flex items-start justify-between mb-6 relative z-10">
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-${course.color}/30 group-hover:bg-${course.color}/10 transition-colors`}>
                <course.icon className={`w-6 h-6 text-muted-foreground group-hover:text-${course.color} transition-colors`} />
              </div>
              <span className={`px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded bg-white/5 text-muted-foreground group-hover:bg-${course.color}/10 group-hover:text-${course.color} border border-white/10 transition-colors`}>
                {course.level}
              </span>
            </div>
            
            <h2 className="text-2xl font-bold text-foreground group-hover:text-white transition-colors mb-3 relative z-10">
              {course.title}
            </h2>
            
            <p className="text-muted-foreground mb-6 flex-1 relative z-10">
              {course.description}
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8 border-t border-white/10 pt-6 relative z-10">
              <div className="flex items-center text-sm text-slate-300">
                <Users className="w-4 h-4 mr-2 text-muted-foreground" />
                {course.audience}
              </div>
              <div className="flex items-center text-sm text-slate-300">
                <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
                {course.duration}
              </div>
            </div>
            
            <div className={`mt-auto flex items-center text-sm font-semibold uppercase tracking-wider text-${course.color} relative z-10`}>
              View Syllabus
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
