import { Link, useLocation } from "react-router-dom"
import { useParams } from "react-router-dom"
import { useEffect,useState } from "react"
import { ArrowLeft, CookingPot, Martini, NotebookText } from "lucide-react";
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
        <section className="px-4 py-8 bg-secondary flex-1">
            <Link to={`/recipes${location.state?.previousSearch || ""}`} className="inline-block mb-4">
                <div className="border flex items-center gap-3 px-3 py-2 rounded-xl font-bold primary-btn">
                    <ArrowLeft/> <p>Back</p>
                </div>
            </Link>
            {drinkData &&
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="aspect-square h-auto md:px-6 border">
                    <img src={`${drinkData.strDrinkThumb}`} alt={drinkData.strDrink} className="w-full h-full object-center rounded-2xl"/>
                </div>
                <div className="border space-y-4 px-4 py-4 shadow-md rounded-2xl shadow-black/20">
                    <h2 className="header text-2xl font-bold font-serif md:text-3xl">{drinkData.strDrink}</h2>
                    <div className="flex flex-wrap gap-4">
                        <p className="shadow-sm shadow-primary bg-primary text-secondary rounded-lg px-2 py-1 text-lg font-bold description">{drinkData.strAlcoholic}</p>
                        <p className="shadow-sm shadow-primary bg-primary text-secondary rounded-lg px-2 py-1 text-lg font-bold description">{drinkData.strCategory}</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <p><Martini size={48}/></p>
                        <div className="capitalize">
                            <p className="text-2xl font-medium">glass</p>
                            <p className="text-lg font-medium">{drinkData.strGlass}</p>
                        </div>
                    </div>
                </div>
                <div className="border py-8 px-4 shadow-md rounded-2xl shadow-black/20">
                    <div className="flex gap-2 items-center mb-6">
                        <p><CookingPot size={38}/></p>
                        <h3 className="font-bold text-2xl">Ingredients</h3>
                    </div>
                    <ul className="space-y-3">
                        {
                            ingredients.map((ing,index)=>(
                                <li key={index} 
                                className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 border-b border-black/10 py-3 last:border-b-0">
                                    <span className="font-medium">{ing.name}</span>
                                    <span className="text-right shrink-0">{ing.measure?.trim() || ""}</span>
                                </li>
                            ))
                        }
                    </ul>
                </div>
                <div className="border py-8 px-4 shadow-md rounded-2xl shadow-black/20">
                    <div className="flex gap-2 items-center mb-6">
                        <p><NotebookText
                            size={38}/></p>
                        <h3 className="font-bold text-2xl">Instruction</h3>
                    </div>
                    <p className="text-lg first-letter:text-3xl first-letter:font-bold">{drinkData.strInstructions}</p>
                </div>
            </div>
            }
        </section>
    )
}