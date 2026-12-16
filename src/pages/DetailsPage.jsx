import { Link, useLocation } from "react-router-dom"
import { useParams } from "react-router-dom"
import { useEffect,useState } from "react"
export default function DetailsPage(){
    const location = useLocation();
    const [drinkData, setDrinkData] = useState(null);
    const {id} = useParams()
    useEffect(()=>{
        const fetchById = async ()=>{
            const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
            const data = await response.json();
            setDrinkData(data.drinks[0])
        };
        fetchById()
    },[id])

    const ingredients = drinkData ? Object.keys(drinkData)
    .filter((ing)=> ing.startsWith("strIngredient") && drinkData[ing]?.trim())
    .map((ing)=>{
        const index = ing.replace("strIngredient", "");
        const measure = drinkData[`strMeasure${index}`]

         return{
            name: drinkData[ing],
            measure: measure
         }
    })
    : [];
    
    return(
        <>
            <Link to={`/recipes${location.state?.previousSearch || ""}`}>Back to Recipes Page</Link>
            {
                drinkData &&
                <div className="w-1/3 bg-amber-200">
                    <img src={drinkData.strDrinkThumb} alt={drinkData.strDrink} />
                    <div>
                        <h2>{drinkData.strDrink}</h2>
                        <p>{drinkData.strAlcoholic} - {drinkData.strCategory}</p>
                        <p>glass: {drinkData.strGlass}</p>
                        <label htmlFor="ingredients">Ingredients</label>
                        <ul>
                            {
                                ingredients.map((ing,index)=>(
                                    <li key={index}>{ing.name} - {ing.measure}</li>
                                ))
                            }
                        </ul>
                        <h3>Instruction</h3>
                        <p>{drinkData.strInstructions}</p>
                    </div>
                </div>
            }
        </>
    )
}