import { useEffect, useState } from "react"
import { RecipeCard } from "./RecipeCard"
import { Pagination } from "./Paginate"

export const RecipeList = () => {
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [searchTerms, setSearchTerm] = useState("")
    const [pageCount, setPageCount] = useState(0)
    const [skip, setSkip] = useState(0)
    async function fetchRecipes() {
        let apiUrl = `https://dummyjson.com/recipes?limit=10&skip=${skip}`
        if (searchTerms.length > 1) {
            apiUrl = `https://dummyjson.com/recipes/search?q=${searchTerms}&limit=10&skip=${skip}`
        }

        try {
            setLoading(true);
            setError(false)
            const recipesResponse = await fetch(apiUrl)
            const recipesjson = await recipesResponse.json();
            setPageCount(recipesjson.total / 10)
            setRecipes(recipesjson.recipes)
            setLoading(false);
        } catch (error) {
            console.log(error)
            setError(true)
            setLoading(false);
        }


    }
    useEffect(() => {
        fetchRecipes();
    }, [skip]);
    const handleSearchTextChange = (event) => {
        setSearchTerm(event.target.value)
    }


    const searchSubmit = () => {
        setSkip(0)
        fetchRecipes();
    }

    const handlePageClick = (event) => {
        setSkip(event.selected * 10)
    }
    return (
        <>
            {loading && <div>Loading...</div>}
            {error && <div>ERROR</div>}
            <div className="search-section">
                <input type="text" placeholder="search recipes" name="search" onChange={handleSearchTextChange} />
                <button className="searchBtn" onClick={searchSubmit}>Search</button>
            </div>
            <div className="card-grid">
                {recipes.map((recipe) => {
                    return <RecipeCard
                        key={recipe.id}
                        id={recipe.id}
                        imgUrl={recipe.image}
                        name={recipe.name}
                        prepTimeMinutes={recipe.prepTimeMinutes}
                        servings={recipe.servings}
                        caloriesPerServing={recipe.caloriesPerServing}
                        cookTimeMinutes={recipe.cookTimeMinutes}
                        difficulty={recipe.difficulty} />

                })}
            </div>
            <Pagination pageCount={pageCount} handlePageChange={(event) => handlePageClick(event)} />
        </>
    )
}