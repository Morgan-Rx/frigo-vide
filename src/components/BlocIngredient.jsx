export default function BlocIngredient({recette}){

    return(
        <div className="bloc-ingredients">
            {recette.ingredients.map((ingredient, index) => (
                <div className="ingredient-recette" key={index}>
                    <span className="ingredient-illustration">{ingredient.illustration}</span>
                    <span className="ingredient-nom">{ingredient.nom}</span>
                    <span className="ingredient-quantite">{ingredient.quantite} {ingredient.unite}</span>
                </div>
            ))}
        </div>
    )
}