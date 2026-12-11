import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"

export const RecipeDetails = () => {
    const routeParams = useParams();
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [recipeDetails, setRecipeDetails] = useState({})

    useEffect(() => {
        async function fetchRecipeDetails() {
            try {
                setLoading(true)
                setError(false)
                const response = await fetch(`https://dummyjson.com/recipes/${routeParams.recipeid}`)
                const responseJson = await response.json();
                setLoading(false)
                setRecipeDetails(responseJson)
            } catch (error) {
                setLoading(false)
                setError(true)
            }

        }
        fetchRecipeDetails();
    }, [])
    return (
        <div className="centered">
            {loading && <h1>Loading....</h1>}
            {loading && <h1>Loading....</h1>}
            <div className="detail-card">

                <img src={recipeDetails && recipeDetails.image ? recipeDetails.image : ""} alt="detail-image" />
                <div className="detail-boddy">
                    <h2>{recipeDetails && recipeDetails.name ? recipeDetails.name : null}</h2>
                    <div className="recipe-meta">
                        <p>
                            <strong>Prep :</strong> {recipeDetails && recipeDetails.prepTimeMinutes ? recipeDetails.prepTimeMinutes : null} mins
                        </p>
                        <p>
                            <strong>Cook :</strong> {recipeDetails && recipeDetails.cookTimeMinutes ? recipeDetails.cookTimeMinutes : null} mins
                        </p>
                        <p>
                            <strong>Servings :</strong>  {recipeDetails && recipeDetails.servings ? recipeDetails.servings : null}
                        </p>
                        <p>
                            <strong>Difficulty :</strong>  {recipeDetails && recipeDetails.difficulty ? recipeDetails.difficulty : null}
                        </p>
                        <p>
                            <strong>Calories :</strong>   {recipeDetails && recipeDetails.caloriesPerServing ? recipeDetails.caloriesPerServing : null} kacl
                        </p>
                        <p>
                            <strong>Cuisine :</strong>   {recipeDetails && recipeDetails.cuisine ? recipeDetails.cuisine : null}
                        </p>
                        <p>
                            <strong>Rating :</strong>   {recipeDetails && recipeDetails.rating ? recipeDetails.rating : null} ({recipeDetails && recipeDetails.reviewCount ? recipeDetails.reviewCount : null} reviews)
                        </p>
                    </div>
                    <div className="ingredients">
                        <h2>Ingrediants</h2>
                        <ul>
                            {recipeDetails && recipeDetails.ingredients && recipeDetails.ingredients.map((item) => <li> {item}</li>)}
                        </ul>
                    </div>
                    <div className="instructions">
                        <h2>Instructions</h2>
                        <ol>
                            {recipeDetails && recipeDetails.instructions && recipeDetails.instructions.map((item) => <li> {item}</li>)}
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    )
}