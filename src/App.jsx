import Nav from "./components/Nav"
import { Routes,Route } from "react-router-dom"
// import Test from "./components/Test"
import HomePage from "./pages/HomePage"
import RecipesPage from "./pages/RecipesPage"
import DetailsPage from "./pages/DetailsPage"
import Footer from "./components/Footer"
export default function App(){
  return(
    <div className="flex flex-col min-h-screen">
      <Nav/>
      <main className="pt-16 flex flex-1 flex-col">
        <Routes>
          <Route index element={<HomePage/>}/>
          <Route path="/recipes" element={<RecipesPage/>}/>
          <Route path="/drink/:id" element={<DetailsPage/>}/>
        </Routes>
      </main>
      {/* <Test/> */}
      <Footer/>
    </div>
  )
}