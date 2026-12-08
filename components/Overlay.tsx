"use client";
import { motion, useScroll, useTransform } from "framer-motion";
export default function Overlay() {
 const { scrollYProgress } = useScroll();
 const y1=useTransform(scrollYProgress,[0,.25],["0%","-150%"]), o1=useTransform(scrollYProgress,[0,.15],[1,0]);
 const y2=useTransform(scrollYProgress,[.15,.45,.6],["100%","0%","-100%"]), o2=useTransform(scrollYProgress,[.15,.3,.45,.6],[0,1,1,0]);
 const y3=useTransform(scrollYProgress,[.4,.7,.9],["100%","0%","-100%"]), o3=useTransform(scrollYProgress,[.4,.6,.7,.9],[0,1,1,0]);
 return <div className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10"><div className="sticky top-0 h-screen flex items-center justify-center p-8 md:p-24 overflow-hidden">
 <motion.div style={{y:y1,opacity:o1}} className="absolute flex flex-col items-center text-center">
 <motion.p initial={{opacity:0}} animate={{opacity:1}} className="text-sm md:text-base tracking-[.4em] uppercase text-zinc-400 mb-5">Data Science • Engineering • Innovation</motion.p>
 <motion.h1 initial={{opacity:0,scale:.9,filter:"blur(10px)"}} animate={{opacity:1,scale:1,filter:"blur(0px)"}} transition={{duration:1.1}} className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white">HashFord</motion.h1>
 <p className="mt-5 text-lg md:text-2xl text-zinc-300 font-light tracking-wide">Harshvardhan Humbe</p>
 <div className="mt-8 flex gap-4 pointer-events-auto"><a href="#projects" className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-zinc-200">Explore my work</a><a href="#contact" className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white">Contact</a></div>
 </motion.div>
 <motion.div style={{y:y2,opacity:o2}} className="absolute w-full max-w-7xl px-8"><h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight">Data Science<br/><span className="text-zinc-500">Engineering Student.</span><br/>Builder & Learner.</h2></motion.div>
 <motion.div style={{y:y3,opacity:o3}} className="absolute w-full max-w-7xl px-8 flex justify-end text-right"><div className="max-w-2xl"><h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight italic">&ldquo;Learn deeply.<br/>Build boldly.<br/><span className="text-zinc-400 not-italic">Lead with purpose.&rdquo;</span></h2></div></motion.div>
 </div></div>;
}