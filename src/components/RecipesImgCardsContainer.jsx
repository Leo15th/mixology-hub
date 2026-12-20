import ImgCard from "../components/ImgCard"
export default function RecipesImgCardsContainer({cocktailData,hasSearch}){
    return(
        <section>
            {
                hasSearch ? 
                <div className="px-8 py-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 bg-amber-50">
                    {
                        !cocktailData.length ?
                        <div>
                            <h2>Cocktail not found</h2>
                        </div>
                        :
                        cocktailData.map((data)=>(
                            <div key={data.idDrink}>
                                <ImgCard cocktail={{
                                    id: data.idDrink,
                                    name: data.strDrink,
                                    imgSrc: data.strDrinkThumb}}/>
                            </div>
                        ))
                    }
                </div>
                :
                <div className="min-h-64 flex flex-col items-center justify-center text-center gap-3 px-4">
                    <h2 className="text-2xl font-bold">
                        Find Your Perfect Cocktail
                    </h2>
                    <p className="text-lg">
                        Search for a cocktail by name to discover
                        its ingredients and recipe.
                    </p>
                    <p className="text-sm opacity-70">
                        Try Mojito, Margarita, or Martini.
                    </p>
                </div>
            }
        </section>
    )
}