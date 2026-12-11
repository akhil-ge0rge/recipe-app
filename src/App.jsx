import { AddRecipes } from "./components/AddRecipes"
import { RecipeDetails } from "./components/RecipeDetails"
import { RecipeList } from "./components/RecipeList"
import { Layout } from "./layout/layout"
import { Routes, Route } from "react-router-dom"
function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<RecipeList />} />
          <Route path="/recipedetail/:recipeid" element={<RecipeDetails />} />
          <Route path="/addrecipe" element={<AddRecipes />} />
        </Route>


      </Routes>
    </ >
  )
}

export default App
