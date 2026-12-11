import { Link } from "react-router-dom"

export const RecipeCard = ({ id, imgUrl, name, prepTimeMinutes, cookTimeMinutes, servings, difficulty, caloriesPerServing }) => {
    return (<div className="card" >
        <img src={imgUrl} alt="recipe_img" />
        <div className="card-body">
            <Link to={`/recipedetail/${id}`}> <h3>{name}</h3></Link>
            <p>
                <strong>Prep:</strong>{prepTimeMinutes} mins
            </p>
            <p>
                <strong>Cook:</strong>{cookTimeMinutes} mins
            </p>
            <p>
                <strong>Servings:</strong>{servings}
            </p>
            <p>
                <strong>Difficulty:</strong>{difficulty}
            </p>
            <p>
                <strong>Calories:</strong>{caloriesPerServing} kcal
            </p>
        </div>

    </div>)
}