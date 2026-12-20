import { Link, useLocation } from "react-router-dom"
export default function ImgCard({cocktail}){
    const location = useLocation();
    return(
        <div id={cocktail.id} className="rounded-2xl overflow-hidden shadow-md shadow-black/50 border/50">
            <img src={cocktail.imgSrc} className="w-full aspect-square h-auto" alt={cocktail.name}></img>
            <div className="p-4 space-y-3 pb-6">
                <h3 className="img-header">{cocktail.name}</h3>
                <div className="flex justify-center">
                    <Link 
                    to={`/drink/${cocktail.id}`}
                    state={{previousSearch: location.search}}
                    className="primary-btn">View Recipe</Link>
                </div>
            </div>
        </div>
    )
}