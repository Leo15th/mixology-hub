export default function ImgCard({cocktail}){
    return(
        <div id={cocktail.id} className="border">
            <img src={cocktail.imgSrc} className="w-full aspect-square h-auto border" alt={cocktail.name}></img>
            <div className="p-2">
                <h3>{cocktail.name}</h3>
                <p>{cocktail.spirit}</p>
                <button className="border rounded-lg px-2 py-1">View Recipe</button>
            </div>
        </div>
    )
}