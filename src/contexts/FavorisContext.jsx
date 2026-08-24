import { createContext, useContext, useState, useEffect } from "react";

export const FavorisContext = createContext()

export default function FavorisProvider({children}){

    // localStorage.getItem() récupère les favoris sauvegardés dans le navigateur sous forme de texte
    // JSON.parse() reconvertit ce texte en tableau JavaScript
    const favorisSauvegardes = JSON.parse(localStorage.getItem("frigoVideFavoris")) || []

    // Au démarrage, le state récupère les favoris déjà sauvegardés dans le navigateur
    const [favoris, setFavoris] = useState(favorisSauvegardes)

    // useEffect se déclenche à chaque fois que le tableau favoris est modifié
    useEffect(() => {
        // localStorage ne peut enregistrer que du texte
        // JSON.stringify() transforme donc le tableau favoris en texte avant de le sauvegarder
        localStorage.setItem("frigoVideFavoris", JSON.stringify(favoris))
    }, [favoris])

    function ajouterFavori(recette){
        // On cherche si une recette avec le même id est déjà présente dans les favoris
        let favoriExiste = favoris.find(favori => favori.id === recette.id)
        if(favoriExiste){
            return
        }
        setFavoris([...favoris, recette])
    }

    function supprimerFavori(id){
        // On recrée la liste sans la recette dont l'id correspond à celle qu'on veut supprimer
        setFavoris(favoris.filter(favori => favori.id !== id))
    }

    function viderFavoris(){
        setFavoris([])
    }

    return(
        <FavorisContext.Provider value={{favoris, ajouterFavori, supprimerFavori, viderFavoris}}>
            {children}
        </FavorisContext.Provider>
    )
}

export function useFavoris(){
    return useContext(FavorisContext)
}