
import { NavLink } from "react-router"
import logo from "../../assets/common/logo.png"
import { Heart, Search, ShoppingCart, User } from "lucide-react"

export default function Header(){

    return(
        <header className="py-10 max-w-330 m-auto flex justify-between">
            <img src={logo} alt="" />
            <nav className="flex gap-15">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/shop">Shop</NavLink>
                <NavLink to="/">About</NavLink>
                <NavLink to="/">Contact</NavLink>
            </nav>
            <div className="flex gap-10">
                <User/>
                <Search/>
                <Heart/>
                <ShoppingCart/>
            </div>
        </header>
    )
}