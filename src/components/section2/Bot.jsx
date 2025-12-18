import React, { useRef } from 'react'
import botimg from '../../assets/Bot.png'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const Bot = () => {
  const botRef = useRef()

  useGSAP(() => {
    gsap.to(botRef.current, {
      y: 20,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    })
  })

  return (
    <div ref={botRef} className="relative">
      <div className="absolute inset-0 bg-[#047cf8] blur-[80px] opacity-20 rounded-full"></div>
      <img src={botimg} alt="AI Bot" className="relative z-10 w-full h-auto max-w-[300px] md:max-w-[450px] object-contain drop-shadow-2xl" />
    </div>
  )
}

export default Bot
