import { useFavoris } from "../contexts/FavorisContext"

import Container from "../components/Container"
import FlecheRetour from "../components/FlecheRetour"
import Titre from "../components/Titre"
import CardRecette from "../components/CardRecette"
import FooterNav from "../components/FooterNav"
import Message from "../components/Message"

export default function Favoris(){

    const { favoris } = useFavoris()

    return(
        <Container>
            <FlecheRetour />
            <Titre niveau="1" type="page">Mes favoris</Titre>
            {favoris.length === 0 ? (
                <Message type="info">
                    Vous n'avez encore aucune recette en favoris.
                </Message>
            ) : (
                <div className="liste-recettes">
                    {favoris.map(recette => (
                        <CardRecette key={recette.id} recette={recette} />
                    ))}
                </div>
            )}
            <FooterNav />
        </Container>
    )
}