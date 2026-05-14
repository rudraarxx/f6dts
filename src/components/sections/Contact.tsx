"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowRight, Building, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Contact() {
  const [inquiryType, setInquiryType] = useState<"services" | "courses">("services");

  return (
    <section className="py-24 bg-background relative border-t border-white/5">
      <div className="absolute inset-0 bg-grid-technical opacity-20 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Get in Touch</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
                Let&apos;s Build the Future Together
              </h2>
              <p className="text-muted-foreground text-lg max-w-md">
                Whether you need professional engineering solutions or want to enroll in our technical training programs, we&apos;re here to help.
              </p>
            </div>

            <div className="space-y-6 pt-8 border-t border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-tech-blue/10 flex items-center justify-center shrink-0 border border-tech-blue/20">
                  <Phone className="w-5 h-5 text-tech-blue" />
                </div>
                <div>
                  <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Phone</h3>
                  <p className="text-foreground font-medium">+91 XXX-XXX-XXXX</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-tech-cyan/10 flex items-center justify-center shrink-0 border border-tech-cyan/20">
                  <Mail className="w-5 h-5 text-tech-cyan" />
                </div>
                <div>
                  <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Email</h3>
                  <p className="text-foreground font-medium">info@f6design.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0 border border-amber-500/20">
                  <MapPin className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">Office</h3>
                  <p className="text-foreground font-medium">Professional Engineering Hub,<br />Technical District, Pune</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#0f172a] rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden"
          >
            {/* Form glowing background accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-tech-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

            <h3 className="text-2xl font-bold text-foreground mb-8">Send an Inquiry</h3>
            
            {/* Custom Inquiry Type Selector */}
            <div className="flex p-1 bg-white/5 rounded-lg mb-8 border border-white/10">
              <button
                onClick={() => setInquiryType("services")}
                className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2 ${
                  inquiryType === "services" 
                    ? "bg-tech-blue/20 text-tech-blue border border-tech-blue/30 shadow-sm" 
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5 border border-transparent"
                }`}
              >
                <Building className="w-4 h-4" />
                Engineering Services
              </button>
              <button
                onClick={() => setInquiryType("courses")}
                className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2 ${
                  inquiryType === "courses" 
                    ? "bg-tech-cyan/20 text-tech-cyan border border-tech-cyan/30 shadow-sm" 
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5 border border-transparent"
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Training Courses
              </button>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">First Name</label>
                  <input 
                    type="text" 
                    placeholder="John" 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tech-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Last Name</label>
                  <input 
                    type="text" 
                    placeholder="Doe" 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tech-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@company.com" 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tech-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>

              {inquiryType === "courses" && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Course of Interest</label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tech-cyan focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option value="" disabled selected>Select a course</option>
                    <option value="revit">Revit Architecture</option>
                    <option value="tekla">Tekla Structures</option>
                    <option value="civil3d">Civil 3D</option>
                    <option value="navisworks">Navisworks Manage</option>
                  </select>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Message</label>
                <textarea 
                  placeholder="How can we help you?" 
                  rows={4}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tech-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              
              <Button type="submit" className={`w-full mt-2 font-medium ${inquiryType === "courses" ? "bg-tech-cyan text-slate-900 hover:bg-tech-cyan/90" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}>
                Submit Inquiry
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
