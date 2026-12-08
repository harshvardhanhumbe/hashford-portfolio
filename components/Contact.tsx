"use client";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin } from "lucide-react";
export default function Contact() {
  return <section id="contact" className="relative z-20 bg-[#121212] py-28 px-8 md:px-24"><div className="max-w-6xl mx-auto">
    <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
      <p className="text-zinc-500 uppercase tracking-[.25em] text-sm mb-4">Get in touch</p>
      <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Let’s build something.</h2>
      <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Open to learning opportunities, technical collaborations and conversations about technology.</p>
    </motion.div>
    <div className="flex flex-wrap justify-center gap-4">
      <a href="mailto:harsha.humbe@gmail.com" className="flex items-center gap-3 px-6 py-4 rounded-full bg-white text-black font-semibold hover:bg-cyan-200 transition"><Mail size={18}/> harsha.humbe@gmail.com</a>
      <a href="https://github.com/harshvardhanhumbe" target="_blank" rel="noreferrer" className="flex items-center gap-3 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10"><Github size={18}/> GitHub</a>
      <a href="https://www.linkedin.com/in/harshvardhan-humbe-41b303434/" target="_blank" rel="noreferrer" className="flex items-center gap-3 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10"><Linkedin size={18}/> LinkedIn</a>
    </div>
    <p className="flex justify-center items-center gap-2 text-zinc-600 mt-8 text-sm"><MapPin size={15}/> Maharashtra, India</p>
  </div></section>;
}
