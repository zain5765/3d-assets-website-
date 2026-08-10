"use client";

import { Boxes, Layers3, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const standards = [
  {
    icon: Layers3,
    title: "Engine-ready topology",
    body: "LOD chains, sensible UV islands, and poly budgets that hold up in real-time builds.",
  },
  {
    icon: Sparkles,
    title: "Production PBR maps",
    body: "Authored albedo, normal, roughness, and metallic maps with consistent texel density.",
  },
  {
    icon: Boxes,
    title: "Pipeline formats",
    body: "FBX, GLB, OBJ, and Blender sources so art and engineering stay in sync.",
  },
];

export function StudioPromise() {
  return (
    <section
      id="studio"
      className="scroll-mt-24 bg-canvas px-5 py-20 sm:px-6 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Studio standard"
          title="Premium means predictable in-engine."
          description="ATLAS assets are authored for shipping games — measured, documented, and ready for your pipeline."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {standards.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="surface-card px-7 py-8 transition-[border-color] duration-300 hover:border-line-strong"
            >
              <item.icon className="text-bronze" size={20} strokeWidth={1.5} />
              <h3 className="mt-6 font-display text-xl font-medium tracking-[-0.02em] text-fog">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
