"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, DraftingCompass, ShieldCheck, FileCheck, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { name: "Services Overview", href: "/services", icon: ArrowLeft, exact: true },
  { name: "Engineering Design", href: "/services/engineering", icon: Building2 },
  { name: "BIM Implementation", href: "/services/bim", icon: DraftingCompass },
  { name: "Structural Audit", href: "/services/audit", icon: ShieldCheck },
  { name: "Project Management", href: "/services/pm", icon: FileCheck },
];

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative min-h-[80vh]">
      {/* Background grid specific to the services layout */}
      <div className="absolute inset-0 bg-grid-technical opacity-10 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-start">
        
        {/* Sticky Sidebar */}
        <aside className="w-full lg:w-72 lg:sticky lg:top-28 shrink-0">
          <div className="p-6 rounded-2xl bg-[#0f172a] border border-white/10 shadow-xl relative overflow-hidden">
            {/* Tech accent line */}
            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-tech-blue via-tech-cyan to-transparent" />
            
            <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-6 ml-2">
              Service Directory
            </h2>
            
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
              <p className="text-xs text-muted-foreground mb-4">Need immediate assistance?</p>
              <Link 
                href="/#contact" 
                className="inline-flex items-center justify-center w-full px-4 py-2 text-sm font-medium rounded-md bg-white/5 text-foreground hover:bg-white/10 border border-white/10 transition-colors"
              >
                Request Consultation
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
