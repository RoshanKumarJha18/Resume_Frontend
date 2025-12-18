import React, { useRef } from 'react'
import Bot from './Bot'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Section2 = () => {
  const container = useRef()

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top 75%',
        end: 'bottom 25%',
        toggleActions: 'play none none none'
      }
    })

    tl.fromTo('.sec2-title', { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
      .fromTo('.sec2-bot', { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .fromTo('.feature-card', { opacity: 0, x: 50 }, { opacity: 1, x: 0, stagger: 0.2, duration: 0.8, ease: 'power3.out' }, '-=0.6')
  }, { scope: container })

  return (
    <div ref={container} className='min-h-[100vh] w-full p-4 md:p-10 bg-[#00020f] flex flex-col items-center justify-center overflow-hidden relative'>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(4,124,248,0.1),transparent_50%)] pointer-events-none"></div>
      <h1 className='sec2-title text-white text-3xl md:text-5xl lg:text-7xl text-center font-bold mb-10 md:mb-16 tracking-widest z-10'>WHY RESUMIFY?</h1>
      <div className='flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl gap-10 z-10'>
        <div className='sec2-bot w-full lg:w-1/2 flex justify-center'>
          <Bot />
        </div>
        <div className='w-full lg:w-1/2 flex flex-col gap-6'>
          {[
            { title: "Build While Chatting", desc: "Create your resume effortlessly by chatting with our AI assistant. No complex forms required." },
            { title: "Check ATS Score", desc: "Analyze your resume against job descriptions to ensure it beats Applicant Tracking Systems." },
            { title: "Smart Suggestions", desc: "Get real-time feedback and actionable suggestions to improve your resume's impact." }
          ].map((feature, index) => (
            <div key={index} className='feature-card p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-[#047cf8]/50 transition-all duration-300 cursor-default group'>
              <h3 className='text-2xl font-bold mb-2 text-[#047cf8] group-hover:text-white transition-colors'>{feature.title}</h3>
              <p className='text-gray-400 group-hover:text-gray-200 transition-colors'>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Section2
