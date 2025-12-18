import React, { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, MapPin, Phone, Send } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
  const container = useRef()

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })

    tl.from('.contact-title', { opacity: 0, y: -30, duration: 0.8, ease: 'power3.out' })
      .from('.contact-info', { opacity: 0, x: -50, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .from('.contact-form', { opacity: 0, x: 50, duration: 0.8, ease: 'power3.out' }, '-=0.6')
  }, { scope: container })

  return (
    <div ref={container} id="contact" className='min-h-screen w-full bg-[#00020f] relative overflow-hidden flex flex-col items-center justify-center p-4 md:p-10'>
       {/* Background effects */}
       <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#047cf8]/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none"></div>
       <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#7c04f8]/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none"></div>

       <h1 className='contact-title text-white text-3xl md:text-6xl font-bold mb-10 md:mb-12 tracking-widest text-center'>GET IN TOUCH</h1>

       <div className='flex flex-col lg:flex-row w-full max-w-6xl gap-10 lg:gap-20 z-10'>
          {/* Contact Info */}
          <div className='contact-info w-full lg:w-1/3 flex flex-col gap-8 text-white'>
             <div className='flex flex-col gap-2'>
                <h3 className='text-2xl font-bold text-[#047cf8]'>Let's Chat</h3>
                <p className='text-gray-400'>Have questions about our AI resume builder? We're here to help you land your dream job.</p>
             </div>
             
             <div className='flex flex-col gap-6'>
                <div className='flex items-center gap-4 group cursor-pointer'>
                   <div className='p-3 rounded-full bg-white/5 group-hover:bg-[#047cf8] transition-colors duration-300'>
                      <Mail size={24} />
                   </div>
                   <div>
                      <p className='text-sm text-gray-400'>Email us at</p>
                      <p className='font-semibold'>support@resumify.ai</p>
                   </div>
                </div>
                <div className='flex items-center gap-4 group cursor-pointer'>
                   <div className='p-3 rounded-full bg-white/5 group-hover:bg-[#047cf8] transition-colors duration-300'>
                      <Phone size={24} />
                   </div>
                   <div>
                      <p className='text-sm text-gray-400'>Call us</p>
                      <p className='font-semibold'>+1 (555) 123-4567</p>
                   </div>
                </div>
             </div>
          </div>

          {/* Contact Form */}
          <form className='contact-form w-full lg:w-2/3 bg-white/5 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-white/10 flex flex-col gap-6'>
             <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className='flex flex-col gap-2'>
                   <label className='text-gray-300 text-sm ml-2'>Name</label>
                   <input type="text" placeholder="John Doe" className='bg-black/20 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-[#047cf8] transition-colors' />
                </div>
                <div className='flex flex-col gap-2'>
                   <label className='text-gray-300 text-sm ml-2'>Email</label>
                   <input type="email" placeholder="john@example.com" className='bg-black/20 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-[#047cf8] transition-colors' />
                </div>
             </div>
             <div className='flex flex-col gap-2'>
                <label className='text-gray-300 text-sm ml-2'>Message</label>
                <textarea rows="4" placeholder="How can we help you?" className='bg-black/20 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-[#047cf8] transition-colors resize-none'></textarea>
             </div>
             <button type="button" className='mt-2 bg-[#047cf8] hover:bg-[#0361c4] text-white font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group'>
                Send Message
                <Send size={20} className='group-hover:translate-x-1 transition-transform' />
             </button>
          </form>
       </div>
    </div>
  )
}

export default Contact