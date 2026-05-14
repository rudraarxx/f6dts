"use client";

import { motion } from "framer-motion";
import { Building2, FileCheck, DraftingCompass, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Engineering Design",
    description: "Precision-driven structural and civil engineering solutions ensuring structural integrity and compliance with international standards.",
    icon: Building2,
    href: "/services/engineering",
    accent: "bg-tech-blue/10 text-tech-blue",
    border: "group-hover:border-tech-blue/50"
  },
  {
    title: "BIM Implementation",
    description: "Transform your workflow with comprehensive Building Information Modeling from LOD 100 through LOD 500.",
    icon: DraftingCompass,
    href: "/services/bim",
    accent: "bg-tech-cyan/10 text-tech-cyan",
    border: "group-hover:border-tech-cyan/50"
  },
  {
    title: "Structural Audit",
    description: "Rigorous assessment and analysis of existing structures to guarantee safety, longevity, and code compliance.",
    icon: ShieldCheck,
    href: "/services/audit",
    accent: "bg-amber-500/10 text-amber-500",
    border: "group-hover:border-amber-500/50"
  },
  {
    title: "Project Management",
    description: "End-to-end technical oversight coordinating between architecture, engineering, and construction teams.",
    icon: FileCheck,
    href: "/services/pm",
    accent: "bg-primary/10 text-primary",
    border: "group-hover:border-primary/50"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export function Services() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-white/5 to-transparent" />
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-white/5 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            Professional Engineering Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            Leveraging advanced technology and rigorous methodologies to deliver structural excellence.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link href={service.href} className={`group block h-full p-8 rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 ${service.border} hover:bg-white/[0.07] relative overflow-hidden`}>
                
                {/* Tech drawing line effect on hover */}
                <div className={`absolute top-0 left-0 w-0 h-[2px] bg-current opacity-50 transition-all duration-500 group-hover:w-full ${service.accent.split(' ')[1]}`} />
                
                <div className="flex flex-col h-full">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${service.accent}`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-8 flex-grow">
                    {service.description}
                  </p>
                  
                  <div className={`flex items-center text-sm font-semibold tracking-wide uppercase transition-colors ${service.accent.split(' ')[1]}`}>
                    Explore Service
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
