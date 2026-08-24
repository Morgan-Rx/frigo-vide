import { useNavigate } from "react-router"
import Container from "../components/Container"
import Titre from "../components/Titre"
import Logo from "../components/Logo"
import Bouton from "../components/Bouton"

export default function Accueil(){

    // Permet de changer de page avec React Router
    const navigate = useNavigate()
    function commencer(){
        navigate("/ingredients")
    }

    return(
        <Container>
            <Titre niveau="1" type="accueil">Frigo Vide</Titre>
            <Logo />
            <p className="texte-accueil">
                On mange quoi ce soir ? Ajoutez les ingrédients disponibles
                dans votre frigo et découvrez des recettes.
            </p>
            <Bouton type="primary" onClick={commencer}>Commencer</Bouton>
        </Container>
    )
}