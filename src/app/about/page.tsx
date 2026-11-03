import { SectionHeader } from "@/components/shared/SectionHeader";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Ox Consults",
  description: "Learn about our founding story, mission, and core values.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-background border-b border-border">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <SectionHeader 
            title="Clarity in Strategy. Confidence in Execution." 
            subtitle="We exist to help ambitious organizations navigate complex challenges and realize their full potential."
            label="About Ox Consults"
          />
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="right">
              <div className="aspect-[4/3] bg-secondary rounded-2xl relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 grid-pattern opacity-50" />
                <span className="text-muted-foreground font-serif italic text-lg relative z-10">Our Story Visual</span>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction="left">
              <h2 className="heading-section text-3xl md:text-4xl mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Ox Consults was founded on a simple premise: traditional consulting models were broken. They either offered high-level strategy that failed in execution, or operational implementation lacking strategic vision.
                </p>
                <p>
                  We built a firm that bridges that gap. Our team combines the rigorous analytical frameworks of top-tier strategy houses with the pragmatic, roll-up-your-sleeves execution capabilities required to actually drive change.
                </p>
                <p>
                  Today, we partner with C-suite executives, founders, and government leaders across the globe, providing the clarity and confidence they need to move their organizations forward.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-navy-deep text-white">
        <div className="container mx-auto px-6">
          <SectionHeader 
            title="Our Values" 
            label="What Drives Us"
            light
            className="mb-16"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Intellectual Honesty", desc: "We tell our clients what they need to hear, not what they want to hear. We follow the data, even when it challenges assumptions." },
              { title: "Pragmatic Impact", desc: "We don't believe in strategy for strategy's sake. Every recommendation we make is grounded in operational reality and executable action." },
              { title: "Enduring Partnership", desc: "We invest in long-term relationships over short-term transactions. Our success is measured solely by our clients' success." }
            ].map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.2}>
                <div className="border-t border-white/20 pt-6">
                  <h3 className="font-serif text-2xl font-bold mb-4 text-gold">{value.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{value.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
