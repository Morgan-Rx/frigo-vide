import { ArrowLeftIcon } from "@phosphor-icons/react"
import { useNavigate } from "react-router"

export default function FlecheRetour(){

    // useNavigate permet de changer de page avec React Router
    const navigate = useNavigate()

    function retour(){
        // -1 pour revenir à la page précédente
        navigate(-1)
    }

    return(
        <button className="fleche-retour" onClick={retour}>
            <ArrowLeftIcon size={26} />
        </button>
    )
}