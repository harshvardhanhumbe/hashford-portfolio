import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Hackathons from "@/components/Hackathons";
import Certifications from "@/components/Certifications";
import Events from "@/components/Events";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
export default function Home(){return <main className="w-full bg-[#121212]"><div className="fixed inset-0 z-50 bg-noise pointer-events-none"/><Hero/><About/><Experience/><Projects/><Hackathons/><Certifications/><Events/><Skills/><Education/><Contact/><footer className="relative z-20 bg-[#121212] border-t border-white/5 text-center py-16 text-zinc-600"><p className="italic text-zinc-500 mb-2">“Built with purpose. Fueled by curiosity.”</p><p>© {new Date().getFullYear()} Harshvardhan Humbe • HashFord</p><p className="mt-2 text-sm">Data Science Engineering Student | Developer | Builder</p></footer></main>}
