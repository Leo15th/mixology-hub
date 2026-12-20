import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import RecipesMiniHero from "../components/RecipesMiniHero"
// import RecipesFilteredBtns from "../components/RecipesFilteredBtns"
import RecipesImgCardsContainer from "../components/RecipesImgCardsContainer"
export default function RecipesPage(){
    const [cocktailData, setCocktailData] = useState([])
    const [loading, setLoading] = useState(false)
    const [hasSearch, setHasSearch] = useState(false)
    const [searchParams, setSearchParams] = useSearchParams()
    const query = searchParams.get("search")
    function handleSearch(searchTerm){
        setSearchParams({
            search: searchTerm.trim().toLowerCase()
        })
    }
    useEffect(()=>{
        if(!query) return;
        const cocktailFetch = async ()=>{
            const inputName = query.trim().toLowerCase()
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
                console.log(cocktailData)
            }
        }
        cocktailFetch();

    },[query])
    return(
        <>
            <RecipesMiniHero onSearch={handleSearch}/>
            {/* <RecipesFilteredBtns/> */}
            {
                loading ?
                <div className="min-h-[50vh] flex justify-center items-center bg-amber-50">
                    <h2 className="header text-4xl font-black">Loading...</h2>
                </div>
                :
                <RecipesImgCardsContainer cocktailData={cocktailData} hasSearch={hasSearch}/>
            }
        </>
    )
 }