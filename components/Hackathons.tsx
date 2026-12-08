"use client";
import Image from "next/image";
import { motion } from "framer-motion";
export default function Hackathons(){
  return <section id="hackathons" className="relative z-20 bg-[#121212] py-28 px-6 md:px-24">
    <div className="max-w-6xl mx-auto">
      <p className="text-cyan-300 uppercase tracking-[.25em] text-xs mb-4">Innovation in action</p>
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">Hackathons & Team Projects</h2>
      <p className="text-zinc-400 max-w-3xl leading-relaxed mb-12">A team achievement built through collaboration, problem-solving and the drive to create technology with real-world impact.</p>
      <motion.div initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="overflow-hidden rounded-[2rem] bg-zinc-900/50 border border-white/10">
        <Image src="/images/tech-miners-team.webp" alt="Tech Miners team at the Internal Smart India Hackathon 2026 award ceremony" width={1280} height={853} sizes="(max-width: 768px) 100vw, 1152px" className="w-full max-h-[560px] object-cover object-center" />
        <div className="p-7 md:p-10">
          <div className="flex flex-wrap gap-3 items-center mb-5"><span className="text-xs uppercase tracking-[.2em] text-cyan-300">Team Tech Miners</span><span className="rounded-full border border-amber-300/30 bg-amber-300/10 text-amber-200 px-3 py-1 text-xs">3rd Place • Internal SIH 2026</span></div>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Internal Smart India Hackathon 2026</h3>
          <p className="text-zinc-400 leading-relaxed max-w-4xl">Our team, Tech Miners, secured 3rd place at our college’s Internal Smart India Hackathon 2026, held on 4 September 2026. We presented <strong className="text-zinc-200">Underground Guardian — an AI- and IoT-based safety system for underground mine workers</strong>, designed around a smart safety cap with environmental and worker-health monitoring and LoRa-based communication.</p>
          <div className="flex flex-wrap gap-2 mt-7">{["ESP32","IoT Sensors","Gas Monitoring","Worker Safety","LoRa Communication","Team Collaboration"].map(t=><span key={t} className="px-3 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-sm">{t}</span>)}</div>
        </div>
      </motion.div>
    </div>
  </section>
}
