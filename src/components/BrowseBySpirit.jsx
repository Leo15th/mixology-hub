export default function BrowseBySpirit(){
    const spirits = [
        {name: "Whiskey"},
        {name: "Vodka"},
        {name: "Gin"},
        {name: "Tequila"},
        {name: "Rum"},
        {name: "Brandy"}
    ]
    return(
        <section className="bg-amber-50">
            <div>
                <h2>Browse by Spirit</h2>
                <p>Explore cocktails by your favorite base spirit. From refreshing rum drinks to bold whiskey classics, discover recipes tailored to your taste.</p>
                <div className="grid grid-cols-3">
                    {
                        spirits.map((spirit,index)=>(
                            <div key={index}>
                                <button type="button" className="border w-full">{spirit.name}</button>
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>
    )
}