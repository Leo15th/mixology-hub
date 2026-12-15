import { spirits } from "../data/general-data"
export default function RecipesPage(){
    return(
        <>
            <section>
                <div>
                    <h2>
                        Discover Cocktails
                    </h2>
                    <p>Explore cocktail recipes, ingredients, and mixing techniques from around the world.</p>
                    <div className="flex gap-3">
                        <input 
                        type="text" 
                        placeholder="Search for a Cocktail...."
                        className="border p-2 rounded-lg"
                        />
                        <button className="border p-2 rounded-lg hover:bg-amber-200">Search</button>
                    </div>
                </div>
            </section>
            <section>
                <div className="grid grid-cols-3">
                    {
                        spirits.map((spirit,index)=>(
                            <div key={index}>
                                <button className="border w-full">{spirit.name}</button>
                            </div>
                        ))
                    }
                </div>
            </section>
            {/* img cards mobile: 2 desktop: 3-4 */}
        </>
    )
 }