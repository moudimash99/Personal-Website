'use client'
import { Text } from '@/components/LanguageProvider'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Download } from 'lucide-react'
import Button from '@/components/Button'
import { useRef } from 'react'
import CommandCenterBackdrop from '@/components/CommandCenterBackdrop'
import Starfield from '@/components/Starfield'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { profile, credentials } from './data/home'
import { sitePages } from '@/data/site'

export default function Page() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef })
  
  // Aggressive parallax upward movement for text (from v13)
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"])
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["0em", "0.5em"])

  return (
    <div ref={containerRef} className="relative bg-[#020617] text-slate-200 overflow-hidden font-sans pb-16 min-h-screen">
      <div className="fixed inset-0 pointer-events-none z-0">
        <CommandCenterBackdrop />
        <Starfield />
      </div>

      <Nav />

      {/* TOP: Cinematic Parallax Header (from v13) + Missing Intro Lines */}
      <motion.div style={{ y: yText }} className="relative z-10 w-full flex flex-col items-center justify-center min-h-screen px-6 pointer-events-none text-center pt-24">
        <div aria-hidden className="hero-glow absolute left-1/2 top-1/2 -z-10 h-[26rem] w-[26rem] sm:h-[38rem] sm:w-[38rem] rounded-full" />
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}
          className="text-[10px] sm:text-xs font-mono text-muted tracking-widest md:tracking-[0.5em] uppercase mb-8"
        >
          <Text>{profile.name}</Text> // <Text>{profile.title}</Text>
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 1.2, filter: 'blur(20px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white leading-[0.9]"
        ><Text>{"Architecting"}</Text><br/>
          <motion.span style={{ letterSpacing }} className="text-sheen inline-block pb-2"><Text>{"resilience"}</Text></motion.span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1.2 }}
          className="mt-6 md:mt-8 text-xl sm:text-3xl md:text-5xl font-light text-slate-400"
        ><Text>{"for data-intensive systems."}</Text></motion.h2>

        {/* The Missing Intro Paragraphs - Fixed Contrast */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 1, duration: 1.2 }}
          className="mt-12 max-w-3xl mx-auto space-y-6 text-base md:text-lg lg:text-xl text-slate-100 font-medium leading-relaxed px-4 drop-shadow-md"
        >
          <p><Text>{profile.introLines[0]}</Text></p>
          <p className="text-emerald-300 italic"><Text>{profile.introLines[1]}</Text></p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1.2 }} className="mt-16 pointer-events-auto">
          <div className="w-px h-16 bg-gradient-to-b from-emerald-500/50 to-transparent mx-auto" />
          <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-emerald-500 mt-4 animate-pulse"><Text>{"Scroll to Continue"}</Text></p>
        </motion.div>
      </motion.div>

      {/* BOTTOM: Pulsing 2-Row Grid (from v14) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 mt-8 pb-32">
        <h3 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.4em] mb-12 text-center border-b border-white/10 pb-4"><Text>{"Trusted By"}</Text></h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {credentials.map((cred, i) => (
            <motion.div
              key={cred.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className={`group relative bg-white/[0.03] backdrop-blur-md border border-white/10 ring-1 ${cred.ring} ${cred.shadow} p-6 md:p-8 rounded-2xl flex flex-col items-center text-center overflow-hidden hover:bg-white/[0.08] hover:-translate-y-1 transition-all duration-300 cursor-crosshair`}
            >
              {/* Eruptive Hover Glow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at center, ${cred.glow} 0%, transparent 60%)` }}
              />

              {cred.plate ? (
                <div className={`${cred.logoBox ?? 'w-14'} h-14 relative rounded-xl bg-white/90 shadow-[0_0_15px_rgba(255,255,255,0.25)] opacity-90 group-hover:opacity-100 transition-opacity duration-500 z-10`}>
                  <div className="absolute inset-1.5">
                    <Image src={cred.logo} alt={cred.name} fill className="object-contain" />
                  </div>
                </div>
              ) : (
                <div className="w-14 h-14 relative opacity-80 group-hover:opacity-100 transition-opacity duration-500 z-10">
                  <Image src={cred.logo} alt={cred.name} fill className="object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
                </div>
              )}
              
              <div className="mt-6 z-10">
                <h4 className="text-sm font-bold text-white tracking-wide"><Text>{cred.name}</Text></h4>
                <p className="text-[9px] text-emerald-400/80 uppercase tracking-widest mt-1"><Text>{cred.subtitle}</Text></p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Site guide: what each page holds, in nav order */}
        <h3 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.4em] mt-24 mb-12 text-center border-b border-white/10 pb-4"><Text>{"What's on this site"}</Text></h3>

        <div className="grid sm:grid-cols-2 gap-4">
          {sitePages.map((page, i) => (
            <motion.div
              key={page.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
            >
              <Link
                href={page.href}
                className="group flex h-full gap-4 bg-white/[0.03] backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/[0.08] hover:border-emerald-500/40 transition-all"
              >
                <span className="font-mono text-xs text-emerald-400/80 pt-1">0{i + 1}</span>
                <div className="flex-1">
                  <h4 className="flex items-center text-base font-bold text-white tracking-wide">
                    <Text>{page.label}</Text>
                    <ArrowRight className="ml-2 h-4 w-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                  </h4>
                  <p className="mt-1 text-sm text-slate-400 leading-relaxed"><Text>{page.blurb}</Text></p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Buttons (Moved to bottom) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.3, duration: 1 }}
          className="flex flex-wrap justify-center gap-4 mt-16 pointer-events-auto"
        >
          <Button href="/experience">
            <Text>{"Start with my experience"}</Text> <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button href={profile.cvUrl} variant="outline" newTab>
            <Download className="mr-2 h-4 w-4" /><Text>{"Download CV"}</Text></Button>
        </motion.div>
      </div>
      <Footer />
    </div>
  )
}