import { createContext, useContext, useState } from "react";
import recettes from "../data/recettes_cuisine.json"

export const IngredientContext = createContext()

export default function IngredientProvider({children}){

    // Le state contient tous les ingrédients ajoutés par l'utilisateur
    const [ingredients, setIngredients] = useState([])

    function ajouterIngredient(nom){
        // trim() enlève les espaces inutiles au début et à la fin du texte
        let nomIngredient = nom.trim()
        if(nomIngredient === ""){
            return
        }
        // On cherche si un ingrédient avec le même nom est déjà présent dans la liste
        // toLowerCase() permet de tout mettre en minuscule
        let ingredientExiste = ingredients.find(
            ingredient => ingredient.nom.toLowerCase() === nomIngredient.toLowerCase()
        )
        // S'il existe déjà on ne l'ajoute pas
        if(ingredientExiste){
            return
        }
        // On crée le nouvel ingrédient
        // Date.now() permet de lui donner un id unique basé sur la date actuelle
        let nouvelIngredient = {id: Date.now(), nom: nomIngredient}

        setIngredients([...ingredients, nouvelIngredient])
    }

    function supprimerIngredient(id){
        // filter() recrée la liste en gardant tous les ingrédients sauf celui dont l'id correspond à celui qu'on veut supprimer
        setIngredients(
            ingredients.filter(ingredient => ingredient.id !== id)
        )
    }

    function viderIngredients(){
        setIngredients([])
    }

    function compterCorrespondances(recette){
        // On garde uniquement les ingrédients saisis par l'utilisateur qui sont présents dans la recette
        let ingredientsCorrespondants = ingredients.filter(ingredient =>
            // some() vérifie si au moins un ingrédient de la recette correspond à l'ingrédient recherché
            recette.ingredients.some(ingredientRecette =>
                // On compare les noms en minuscule
                // includes() permet par exemple de faire correspondre "tomate" avec "tomates concassées"
                ingredientRecette.nom
                    .toLowerCase()
                    .includes(ingredient.nom.toLowerCase())
            )
        )
        // On retourne le nombre d'ingrédients trouvés dans la recette
        return ingredientsCorrespondants.length
    }

    // Par défaut aucune recette n'est proposée
    let recettesFiltrees = []

    // On cherche des recettes seulement si l'utilisateur a ajouté au moins un ingrédient
    if(ingredients.length > 0){
        // On parcourt toutes les recettes du JSON et on garde celles qui ont au moins une correspondance
        recettesFiltrees = recettes.filter(
            recette => compterCorrespondances(recette) > 0
        )
        // sort() classe les recettes en fonction du nombre de correspondances
        // La recette qui possède le plus d'ingrédients recherchés apparaît en premier
        recettesFiltrees.sort(
            (recetteA, recetteB) =>
                compterCorrespondances(recetteB) - compterCorrespondances(recetteA)
        )
    }

    return(
        <IngredientContext.Provider value={{ingredients, ajouterIngredient, supprimerIngredient, viderIngredients, recettesFiltrees}}>
            {children}
        </IngredientContext.Provider>
    )
}

export function useIngredient(){
    return useContext(IngredientContext)
}