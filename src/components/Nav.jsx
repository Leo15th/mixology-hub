import { Link } from "react-router-dom"
import { useState,useEffect } from "react"
export default function Nav(){
    const [isScroll,setIsScroll] = useState(false)
    useEffect(()=>{
        const handleScroll = () => {
            if(window.scrollY>50){
                setIsScroll(true)
            }else{
                setIsScroll(false)
            }
        }
        window.addEventListener("scroll", handleScroll)
        return()=>{
            window.removeEventListener("scroll", handleScroll)
        }
    },[])
    return(
        <nav className={`fixed z-50 w-full top-0 h-16 flex items-center justify-between px-10 py-4 transition-all duration-75 ${isScroll? "bg-transparent backdrop-blur-2xl border-b border-primary/50 shadow-md shadow-secondary/30": "bg-primary"}`}>
            <Link to="/" className={`text-3xl font-black font-text-primary italic tracking-widest transition-colors duration-150 ${isScroll? "text-primary text-shadow-sm text-shadow-secondary" : "text-secondary"}`}>Mixology Hub</Link>
            <Link to="/recipes">Menu Page</Link>
        </nav>
    )
}