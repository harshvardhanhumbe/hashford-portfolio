"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, 95]);
  const imageScale = useTransform(scrollY, [0, 700], [1.02, 1.13]);
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#090b10] flex items-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(30,64,100,.24),transparent_38%)]" />
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-y-0 right-0 w-full md:w-[82%] overflow-hidden">
        <motion.img
          src="/images/hashford-portrait.webp"
          alt="Portrait of Harshvardhan Humbe"
          initial={{ opacity: 0, scale: 1.12, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: [1.04, 1.09, 1.04], filter: "blur(0px)" }}
          transition={{ opacity: { duration: 1.4 }, filter: { duration: 1.4 }, scale: { duration: 22, repeat: Infinity, ease: "easeInOut" } }}
          className="h-full w-full object-cover object-[52%_center] md:object-[center_34%]"
        />
        <motion.div aria-hidden="true" animate={{ opacity: [0.12, 0.34, 0.12], x: [0, 16, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_45%,rgba(70,130,190,.22),transparent_48%)]" />
        <motion.div aria-hidden="true" animate={{ opacity: [0.05, 0.18, 0.05] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-0 bg-gradient-to-br from-cyan-300/10 via-transparent to-transparent" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#090b10] via-[#090b10]/90 md:via-[#090b10]/75 to-[#090b10]/10 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-transparent to-[#090b10]/25 z-[1]" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 py-32">
        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .2 }} className="max-w-3xl">
          <p className="text-cyan-300 uppercase tracking-[.32em] text-xs md:text-sm mb-6">Data Science • Engineering • Innovation</p>
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-bold tracking-[-.07em] leading-[.9] text-white">Hash<span className="text-cyan-300">Ford.</span></h1>
          <p className="mt-7 text-xl md:text-2xl text-zinc-100 font-light">Harshvardhan Sushil Humbe</p>
          <p className="mt-5 max-w-xl text-zinc-300 text-base md:text-lg leading-relaxed">B.Tech Data Science Engineering student, developer and curious builder — turning ideas into practical technology.</p>
          <div className="flex flex-wrap gap-3 mt-9"><a href="#projects" className="rounded-full bg-white text-black px-6 py-3 font-semibold hover:bg-cyan-200 transition">Explore my work</a><a href="#contact" className="rounded-full border border-white/25 bg-white/5 text-white px-6 py-3 hover:bg-white/10 transition">Get in touch</a></div>
          <div className="flex gap-5 mt-9 text-zinc-300"><a href="https://github.com/harshvardhanhumbe" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-cyan-300 transition"><Github size={19}/></a><a href="https://www.linkedin.com/in/harshvardhan-humbe-41b303434/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-cyan-300 transition"><Linkedin size={19}/></a><a href="mailto:harsha.humbe@gmail.com" aria-label="Email" className="hover:text-cyan-300 transition"><Mail size={19}/></a></div>
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-zinc-400 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[.3em]"><ArrowDown size={16}/> Scroll to explore</a>
    </section>
  );
}
