import { useState } from "react"
import RecipesMiniHero from "../components/RecipesMiniHero"
// import RecipesFilteredBtns from "../components/RecipesFilteredBtns"
import RecipesImgCardsContainer from "../components/RecipesImgCardsContainer"
export default function RecipesPage(){
    const [cocktailData, setCocktailData] = useState([])
    const [loading, setLoading] = useState(false)
    const [hasSearch, setHasSearch] = useState(false)
    function handleSearch(searchTerm){
        const cocktailFetch = async ()=>{
            const inputName = searchTerm.trim().toLowerCase()
            try{
                setLoading(true)
                const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${inputName}`)
                const data = await response.json();
                const drinksArr = data.drinks;
                setCocktailData(drinksArr || [])
                console.log(drinksArr)
            }finally{
                setLoading(false)
                setHasSearch(true)
            }
        }
        cocktailFetch();
    }
    return(
        <>
            <RecipesMiniHero onSearch={handleSearch}/>
            {/* <RecipesFilteredBtns/> */}
            {
                loading ?
                <div className="min-h-[30vh]">
                    <h2>Loading...</h2>
                </div>
                :
                <RecipesImgCardsContainer cocktailData={cocktailData} hasSearch={hasSearch}/>
            }
        </>
    )
 }