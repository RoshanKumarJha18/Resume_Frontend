import { ArrowUpRight } from "lucide-react"
import { useNavigate } from 'react-router-dom'

const Button = () => {
  const navigate = useNavigate()

  const openChat = () => {
    navigate('/builder')
  };

  return (
    
    <div className="group h-fit w-fit mx-auto mt-7 bg-[#047cf8] hover:bg-[#0361c4] px-6 rounded-full py-3 flex gap-5 items-center cursor-pointer transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(4,124,248,0.5)]"
    onClick={openChat}>
      <button className="cursor-pointer text-white font-bold text-lg tracking-wider">Explore Now</button>
      <div className="bg-white h-12 w-12 rounded-full flex justify-center cursor-pointer items-center transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={24} color="black" strokeWidth='3px' /></div>
    </div>
  )
}

export default Button
