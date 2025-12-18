import React, { useState, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const Navbar = () => {
    const navRef = useRef()
    const iconRef = useRef()
    const [isOpen, setIsOpen] = useState(false)
    const link = [
        {name: 'HOME', link: '#home'}, {name: 'ABOUT', link: '#about'}, {name: 'CONTACT', link: '#contact'}]

    useGSAP(() => {
        gsap.fromTo(navRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'power3.out' })
    }, [])

    useGSAP(() => {
        if (isOpen) {
            gsap.to(navRef.current, { height: 'auto', borderRadius: '1.5rem', backgroundColor: 'rgba(0, 0, 0, 0.8)', duration: 0.5, ease: 'power3.out' })
            gsap.to(iconRef.current, { rotation: 90, duration: 0.3 })
            gsap.fromTo('.nav-link', { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', delay: 0.1 })
        } else {
            gsap.to(navRef.current, { height: '64px', borderRadius: '9999px', backgroundColor: 'transparent', duration: 0.5, ease: 'power3.inOut' })
            gsap.to(iconRef.current, { rotation: 0, duration: 0.3 })
        }
    }, { scope: navRef, dependencies: [isOpen] })

  return (
    <div ref={navRef} className="navbar relative z-50 h-16 rounded-full w-[95%] md:w-[80%] lg:w-[55%] m-auto flex flex-col md:flex-row items-center px-4 md:px-10 justify-start md:justify-between py-4 md:py-0 overflow-hidden">
      <div className='flex w-full md:w-auto justify-between items-center'>
        <h1 className='text-white tracking-[0.25rem] text-xl md:text-2xl'>RESUMIFY</h1>
        <div ref={iconRef} className='md:hidden text-white cursor-pointer' onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
        </div>
      </div>
      <div className={`transition-opacity duration-300 flex flex-col gap-4 w-full md:flex md:flex-row md:gap-2 items-center md:w-auto ${isOpen ? 'opacity-100 mt-4 mb-4' : 'opacity-0 h-0 md:h-auto md:opacity-100 md:mt-0 md:mb-0 pointer-events-none md:pointer-events-auto'}`}>
        {link.map((items,index)=>{
            return <a key={index} className='nav-link text-white text-sm md:text-base mx-1 md:mx-2 tracking-[0.1rem] px-3 md:px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all duration-300 block text-center w-full md:w-auto' href={items.link}>{items.name}</a>
        })}
      </div>
    </div>
  )
}

export default Navbar
