import React, { useRef } from 'react'
import bgimg from '../../assets/bg.png'
import img1 from '../../assets/Vector.png'
import img2 from '../../assets/image 4.png'
import Navbar from './Navbar'
import Hero from './Hero'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const section1 = () => {
  const container = useRef()
  const image1 = useRef()
  const image2 = useRef()

  useGSAP(() => {
    const tl = gsap.timeline()
    tl.from(image1.current, { x: -100, opacity: 0, duration: 1.5, ease: 'power3.out' }, 'start')
      .from(image2.current, { x: 100, opacity: 0, duration: 1.5, ease: 'power3.out' }, 'start')

    // Continuous floating animation
    gsap.to(image1.current, { y: 20, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to(image2.current, { y: -20, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut' })
  }, { scope: container })

  return (
    <div ref={container} className='h-[100vh] w-full relative overflow-hidden'>
      <div className='h-full w-full relative'>
        <img className='object-cover h-full w-full relative' src={bgimg} alt="bg" />
      <img ref={image1} className='hidden lg:block h-110 absolute bottom-0 left-0' src={img1} alt="" />
      <img ref={image2} className='hidden lg:block h-140 absolute bottom-20 right-0' src={img2} alt="" />
      </div>
      <div className='absolute p-4 md:p-10 h-[100vh] w-full bg-[#00000030] top-0 left-0'>
            <Navbar />
            <Hero />
      </div>
    </div>
  )
}

export default section1
