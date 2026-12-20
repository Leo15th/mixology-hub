import { Link } from "react-router-dom";
export default function Hero(){
    return(
        <section className="px-10 py-20 bg-[url(/heroImg.webp)] bg-cover bg-center pt-28 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="p-6 relative z-40 rounded-2xl backdrop-blur-xs backdrop-contrast-150 backdrop-brightness-110 shadow-md shadow-secondary/30 space-y-4 max-w-lg lg:max-w-xl mx-auto">
                <h1 className="section-header text-secondary">Discover Your Next Favorite Cocktail</h1>
                <p className="section-description text-light">
                    Explore cocktail recipes, ingredients, and mixing instructions.<br/>
                    From timeless classics to modern creations, find the perfect drink for any occasion.
                </p>
                <div className="flex justify-center py-2">
                    <Link className="primary-btn" to="/recipes">Explore Recipes</Link>
                </div>
            </div>
        </section>
    )
}