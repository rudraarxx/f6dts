"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Box, Compass, Layers, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { name: "Academy Overview", href: "/courses", icon: ArrowLeft, exact: true },
  { name: "Revit Architecture", href: "/courses/revit", icon: Box },
  { name: "Tekla Structures", href: "/courses/tekla", icon: Layers },
  { name: "Civil 3D", href: "/courses/civil3d", icon: Compass },
];

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative min-h-[80vh]">
      {/* Background grid specific to the courses layout */}
      <div className="absolute inset-0 bg-grid-technical opacity-10 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-start">
        
        {/* Sticky Sidebar */}
        <aside className="w-full lg:w-72 lg:sticky lg:top-28 shrink-0">
          <div className="p-6 rounded-2xl bg-[#0f172a] border border-white/10 shadow-xl relative overflow-hidden">
            {/* Tech accent line - Education theme (Green/Cyan) */}
            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-tech-cyan via-emerald-500 to-transparent" />
            
            <div className="flex items-center gap-2 mb-6 ml-2">
              <BookOpen className="w-4 h-4 text-tech-cyan" />
              <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-wider">
                Course Catalog
              </h2>
            </div>
            
            <nav className="space-y-2">
              {sidebarLinks.map((link) => {
                const isActive = link.exact ? pathname === link.href : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
                      isActive 
                        ? "bg-white/10 text-white" 
                        : "text-muted-foreground hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <link.icon className={cn(
                      "w-4 h-4 transition-colors", 
                      isActive ? "text-tech-cyan" : "text-muted-foreground group-hover:text-tech-cyan"
                    )} />
                    {link.name}
                  </Link>
                );
              })}
            </nav>
            
            <div className="mt-8 pt-6 border-t border-white/10 ml-2">
              <p className="text-xs text-muted-foreground mb-4">Ready to upgrade your skills?</p>
              <Link 
                href="/#contact" 
                className="inline-flex items-center justify-center w-full px-4 py-2 text-sm font-medium rounded-md bg-tech-cyan text-slate-900 hover:bg-tech-cyan/90 transition-colors"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 w-full min-w-0">
          {children}
        </main>
        
      </div>
    </div>
  );
}
