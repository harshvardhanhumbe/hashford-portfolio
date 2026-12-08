"use client";
import { motion } from "framer-motion";
const education = [
  { level: "Currently pursuing", title: "B.Tech — Data Science Engineering", school: "D.Y. Patil Technical Campus, Talsande", result: "Second Year • Undergraduate" },
  { level: "Higher Secondary Certificate (HSC)", title: "Higher Secondary Education", school: "S.M. Dnyandeo Mohekar Mahavidyalaya, Kallamb", result: "63%" },
  { level: "Secondary School Certificate (SSC)", title: "Secondary Education", school: "Vidya Bhavan Highschool, Kallamb", result: "92.80%" },
];
const semesters = [{name:"Semester 1",sgpa:"7.45"},{name:"Semester 2",sgpa:"8.10"}];
export default function Education() {
  return <section className="relative z-20 bg-[#121212] py-28 px-8 md:px-24"><div className="max-w-6xl mx-auto">
    <p className="text-zinc-500 uppercase tracking-[.25em] text-sm mb-4">Academic journey</p><h2 className="text-4xl md:text-5xl font-bold text-white mb-12">Education</h2>
    <div className="border-l border-white/15 pl-8 md:pl-12 space-y-12">
      {education.map((item, index) => <motion.div key={item.title} initial={{ opacity: 0, x: -22 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: .55, delay: index * .08 }} viewport={{ once: true }} className="relative">
        <span className="absolute -left-[38px] md:-left-[54px] top-2 w-3 h-3 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,.6)]" /><p className="text-cyan-300 text-xs md:text-sm uppercase tracking-widest mb-3">{item.level}</p><h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{item.title}</h3><p className="text-lg md:text-xl text-zinc-300 mb-2">{item.school}</p><p className="text-zinc-400">{item.result}</p>
      </motion.div>)}
    </div>
    <div className="mt-20 rounded-3xl border border-white/10 bg-zinc-900/40 p-7 md:p-10">
      <p className="text-cyan-300 uppercase tracking-[.22em] text-xs mb-3">Academic performance</p><div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8"><h3 className="text-3xl md:text-4xl font-bold text-white">B.Tech Semester Results</h3><div><p className="text-zinc-500 text-xs uppercase tracking-widest">Overall CGPA</p><p className="text-4xl font-bold text-cyan-300">7.76</p></div></div>
      <div className="grid sm:grid-cols-2 gap-4">{semesters.map((s,i)=><motion.div key={s.name} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}} className="rounded-2xl bg-black/30 border border-white/5 p-6"><p className="text-zinc-400">{s.name}</p><p className="text-3xl font-semibold text-white mt-2">{s.sgpa} <span className="text-sm text-zinc-500 font-normal">SGPA</span></p></motion.div>)}</div>
      <p className="text-zinc-600 text-xs mt-5">Semester 1 and 2 results as provided.</p>
    </div>
  </div></section>;
}
