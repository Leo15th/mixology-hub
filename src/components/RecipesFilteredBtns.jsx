import { spirits } from "../data/general-data"
export default function RecipesFilteredBtns(){
    return(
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
    )
}