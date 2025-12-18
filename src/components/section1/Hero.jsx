import React, { useRef } from 'react'
import Button from './Button'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const Hero = () => {
  const container = useRef()

  useGSAP(() => {
    const tl = gsap.timeline()
    tl.from('.hero-text', { opacity: 0, y: 50, filter: 'blur(10px)', duration: 1, delay: 1 })
      .from('.hero-btn', { opacity: 0, scale: 0.5, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.5')
  }, { scope: container })

  return (
    <div ref={container} className='text-white absolute mt-20 md:mt-30 h-full w-full left-0 flex flex-col items-center px-4'>
      <h1 className='hero-text text-4xl md:text-6xl lg:text-8xl text-center font-bold leading-tight'>AI POWERED RESUME BUILDER</h1>
      <div className='hero-btn'>
        <Button />
      </div>
    </div>
  )
}

export default Hero
