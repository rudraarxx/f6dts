"use client";



const partners = [
  { name: "Autodesk", desc: "BIM Solutions" },
  { name: "Bentley", desc: "Infrastructure" },
  { name: "Trimble", desc: "Construction tech" },
  { name: "Nemetschek", desc: "AEC Software" },
  { name: "Procore", desc: "Management" },
  { name: "Bluebeam", desc: "PDF Collaboration" },
];

export function LogoStrip() {
  // Duplicate array to create the seamless infinite scroll effect
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-12 border-y border-white/5 bg-background overflow-hidden flex flex-col items-center">
      <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-8 text-center">
        Powered by Industry Standard Technologies
      </p>
      
      <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
        <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-marquee">
          {duplicatedPartners.map((partner, index) => (
            <li key={index} className="flex flex-col items-center justify-center opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <div className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
                <div className="h-6 w-6 bg-primary/20 rounded-sm border border-primary/30 flex items-center justify-center">
                  <div className="h-2 w-2 bg-primary rounded-sm" />
                </div>
                {partner.name}
              </div>
              <span className="text-xs text-muted-foreground mt-1">{partner.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
