import { useState } from "react"
export default function RecipesMiniHero({onSearch}){
    const [name,setName] = useState("")
    function handleChange(e){
        setName(e.target.value)
    }
    function handleClick(){
        if(!name.trim()) {
            alert("enter the name")
            return
        };
        onSearch(name)
    }
    return(
        <section>
            <div>
                <h2>
                    Discover Cocktails
                </h2>
                <p>Explore cocktail recipes, ingredients, and mixing techniques from around the world.</p>
                <div className="flex gap-3">
                    <input 
                    type="text" 
                    value={name}
                    onChange={handleChange}
                    placeholder="Search for a Cocktail...."
                    className="border p-2 rounded-lg"
                    />
                    <button className="border p-2 rounded-lg hover:bg-amber-200" onClick={handleClick}>Search</button>
                </div>
            </div>
        </section>
    )
}