import { NavLink } from "react-router"
import { HouseIcon, ListBulletsIcon, HeartIcon } from "@phosphor-icons/react"

export default function FooterNav(){

    return(
        <nav className="footer-nav">
            {/* NavLink permet de naviguer avec React Router sans recharger la page */}
            <NavLink
                to="/ingredients"
                // isActive vaut true si on se trouve actuellement sur cette route
                // On change donc la classe pour connaitre l'icone active
                className={({isActive}) => isActive ? "nav-actif" : "nav-lien"}
            >
                <HouseIcon size={26} />
            </NavLink>
            <NavLink
                to="/recettes"
                className={({isActive}) => isActive ? "nav-actif" : "nav-lien"}
            >
                <ListBulletsIcon size={26} />
            </NavLink>
            <NavLink
                to="/favoris"
                className={({isActive}) => isActive ? "nav-actif" : "nav-lien"}
            >
                <HeartIcon size={26} />
            </NavLink>
        </nav>
    )
}