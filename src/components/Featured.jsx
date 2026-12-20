import { useState, useEffect } from "react"
import ImgCard from "./ImgCard"
const featuredIds = [
    11000,
    11007,
    17212,
    11004
]
export default function Featured(){
    const [featuredDrinks, setFeaturedDrinks] = useState([])
    useEffect(()=>{
        const loadFeatured = async()=>{
            const fetchDrink = async(id)=>{
                const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
                return response
            };
            const requests = featuredIds.map((id) => {
                return fetchDrink(id)
            })
            const responses = await Promise.all(requests)
            const responesesData = responses.map(async(res)=>{
                const data = await res.json();
                return data.drinks[0]
            })
            const drinks = await Promise.all(responesesData)
            setFeaturedDrinks(drinks)
        }
        loadFeatured()
    },[])
    return(
        <section className="bg-secondary px-8 py-10 flex-1">
            <div className="space-y-4 mb-6 max-w-md mx-auto">
                <h2 className="section-header">Featured Cocktials</h2>
                <p className="section-description">Discover some of the most popular and iconic cocktails, from timeless classics to modern favorites.</p>
            </div>
            <div className="grid grid-cols-1">
                {  
                    featuredDrinks.map((cocktail)=>(
                        <div key={cocktail.idDrink}>
                            <ImgCard cocktail={{
                                id: cocktail.idDrink,
                                name: cocktail.strDrink,
                                category: cocktail.strCategory,
                                imgSrc: cocktail.strDrinkThumb}}/>
                        </div>
                    ))
                }
            </div>
        </section>
    )
}