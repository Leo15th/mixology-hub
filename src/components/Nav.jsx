import { Link } from "react-router-dom"
export default function Nav(){
    return(
        <nav className="bg-transparent backdrop-blur-2xl border-b-2 border-amber-700 fixed w-full top-0 h-16 flex items-center px-10">
            <Link to="/" className="text-2xl">Mixology Hub</Link>
            <Link to="/recipes-page">Menu Page</Link>
        </nav>
    )
}