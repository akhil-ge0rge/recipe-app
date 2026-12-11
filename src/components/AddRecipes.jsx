import { useState } from "react"
import { useNavigate } from "react-router-dom"

export const AddRecipes = () => {
    const navigate = useNavigate()
    const [recipeData, setRecipeData] = useState({
        name: '',
        preptime: 0,
        cooktime: 0,
        servings: 0,
        difficulty: "Easy",
        calories: 0,
        instructions: "",
        ingredients: ""


    })

    const [error, setError] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleChange = (event) => {
        setRecipeData((prev) => ({
            ...prev, [event.target.name]: event.target.value
        }))
    }

    const handleSubmit = (event) => {

        event.preventDefault();
        addRecipe();
    }

    const addRecipe = async () => {
        try {
            setError(false)
            setLoading(true)
            const response = await fetch("https://dummyjson.com/recipes/add", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(recipeData)
            })

            if (response.ok) {
                setLoading(false)
                navigate("/")
            }
            console.log("RES:____", response)
        } catch (error) {
            setError(true)
            setLoading(false)
            console.log(error)
        }
    }
    return (<div className="content centerd">
        {loading && <h3>Loading.....</h3>}
        {error && <h3>Error.....</h3>}
        <div className="form-card">
            <h2> Add New Recipe</h2>
            <form onSubmit={handleSubmit}>
                <label>Recipe Name</label>
                <input type="text" name="name" value={recipeData.name} onChange={handleChange} />
                <label>Prep Time (minutes)</label>
                <input type="number" name="preptime" value={recipeData.preptime} onChange={handleChange} />
                <label>Cook Time (minutes)</label>
                <input type="number" name="cooktime" value={recipeData.cooktime} onChange={handleChange} />
                <label>Servings</label>
                <input type="number" name="servings" value={recipeData.servings} onChange={handleChange} />
                <label>Difficulty</label>
                <select value={recipeData.difficulty} name="difficulty" onChange={handleChange}>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>
                <label>Calories Per Servings</label>
                <input type="number" name="calories" value={recipeData.calories} onChange={handleChange} />
                <label>Ingredients (comma serprated values)</label>
                <textarea cols="50" rows="4" name="ingredients" value={recipeData.ingredients} onChange={handleChange} />
                <label>Instructions (comma serprated values)</label>
                <textarea cols="50" rows="4" name="instructions" value={recipeData.instructions} onChange={handleChange} />
                <button type="submit" > Add Recipe</button>
            </form>
        </div>
    </div>)
}