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
        <section className="bg-secondary px-8 py-10 min-h-60">
            <div className="space-y-2 mb-4">
                <h2 className="section-header text-primary">
                    Discover Cocktails
                </h2>
                <p className="section-description text-dark">Explore cocktail recipes, ingredients, and mixing techniques from around the world.</p>
            </div>
            <div className="flex gap-3 justify-center items-center min-h-16">
                <input 
                type="text" 
                value={name}
                onChange={handleChange}
                placeholder="Search for a Cocktail...."
                className="border p-2 rounded-lg"
                />
                <button className="primary-btn" onClick={handleClick}>Search</button>
            </div>
        </section>
    )
}