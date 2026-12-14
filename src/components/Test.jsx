import { useState } from "react";
export default function Test(){
    const [name,setName] = useState("")
    const [cocktailData, setCocktailData] = useState([])
    function handleChange(e){
        setName(e.target.value)
    }
    const cocktailFetch = async ()=>{
        const inputName = name.trim().toLowerCase()
        const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${inputName}`)
        const data = await response.json();
        const drinksArr = data.drinks;
        setCocktailData(drinksArr)
        console.log(drinksArr)
    }
    function handleClick(){
        cocktailFetch();
    }
    return(
        <>
            <input
            type="text"
            className="border"
            value={name}
            onChange={handleChange}
            />
            <button className="border" type="submit" onClick={handleClick}>Log</button>
            <div className="grid grid-cols-4 max-w-5xl">
                {cocktailData &&
                    cocktailData.map((cocktail)=>(
                        <div key={cocktail.idDrink} className="border">
                            <img src={cocktail.strDrinkThumb}/>
                            <h2 className="cocktailName">{cocktail.strDrink}</h2>
                        </div>
                    ))
                }
            </div>
        </>
    )
}