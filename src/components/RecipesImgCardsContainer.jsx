import ImgCard from "../components/ImgCard"
export default function RecipesImgCardsContainer({cocktailData,hasSearch}){
    return(
        <section>
            {
                hasSearch ? 
                <div className="grid grid-cols-2">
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
                                    spirit: data.strIngredient1, 
                                    imgSrc: data.strDrinkThumb}}/>
                            </div>
                        ))
                    }
                </div>
                :
                <div>
                    <h2>Nothing to Show</h2>
                    {/* or null */}
                </div>
            }
        </section>
    )
}