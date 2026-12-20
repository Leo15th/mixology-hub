export default function Footer(){
    return(
        <footer className="bg-primary px-10 py-4">
            <div className="space-y-4">
                <h2 className="header text-xl tracking-wide text-center text-secondary font-semibold">Mixology Hub</h2>
                <p className="description text-lg text-center text-light">Discover cocktail recipes, ingredients,
and mixing instructions for every occasion.</p>
                {/* <ul>
                    <li>the pages will be here</li>
                </ul> */}
            </div>
            <div className="mt-6 text-center space-y-4">
                <p className="description text-base text-light/70 font-bold text-shadow-sm cursor-default text-shadow-black">Powered by TheCocktailDB</p>
                <p className="description text-sm text-light/40 text-shadow-md text-shadow-black/50 cursor-default">© 2026 Mixology Hub. Built by Phyo Wai Aung.</p>
            </div>
        </footer>
    )
}