import Nav from "./components/Nav"
import { Routes,Route } from "react-router-dom"
// import Test from "./components/Test"
import HomePage from "./pages/HomePage"
import RecipesPage from "./pages/RecipesPage"
import Footer from "./components/Footer"
export default function App(){
  return(
    <>
      <Nav/>
      <main className="pt-16">
        <Routes>
          <Route index element={<HomePage/>}/>
          <Route path="/recipes-page" element={<RecipesPage/>}/>
        </Routes>
      </main>
      {/* <Test/> */}
      <Footer/>
    </>
  )
}