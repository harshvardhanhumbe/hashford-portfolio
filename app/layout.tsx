import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
const inter=Inter({subsets:["latin"]});
export const metadata:Metadata={title:"HashFord | Harshvardhan Humbe — Data Science Student",description:"Portfolio of Harshvardhan Humbe (HashFord), a Data Science Engineering student interested in AI, IoT and software development."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className="scroll-smooth"><body className={`${inter.className} antialiased selection:bg-white selection:text-black`}>{children}</body></html>}
