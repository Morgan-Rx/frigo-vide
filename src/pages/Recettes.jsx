import { useIngredient } from "../contexts/IngredientContext"

import Container from "../components/Container"
import FlecheRetour from "../components/FlecheRetour"
import Titre from "../components/Titre"
import CardRecette from "../components/CardRecette"
import FooterNav from "../components/FooterNav"
import Message from "../components/Message"

export default function Recettes(){

    const { ingredients, recettesFiltrees } = useIngredient()

    let contenu
    // Si aucun ingrédient n'a été ajouté
    if(ingredients.length === 0){
        contenu = (
            <Message type="erreur">
                Ajoutez au moins un ingrédient pour trouver des recettes.
            </Message>
        )
    // Si des ingrédients ont été ajoutés mais qu'aucune recette ne correspond
    }else if(recettesFiltrees.length === 0){
        contenu = (
            <Message type="info">
                Aucune recette ne correspond à vos ingrédients.
            </Message>
        )
    // Sinon on affiche toutes les recettes trouvées
    }else{
        contenu = (
            <div className="liste-recettes">
                {recettesFiltrees.map(recette => (
                    <CardRecette key={recette.id} recette={recette} />
                ))}
            </div>
        )
    }

    return(
        <Container>
            <FlecheRetour />
            <Titre niveau="1" type="page">Mes recettes</Titre>
            {contenu}
            <FooterNav />
        </Container>
    )
}