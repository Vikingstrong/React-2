import { NavLink } from "react-router";

import logo from "../../assets/common/logo.png"


export default function Header() {

    return (
        <header className="flex p-5 max-w-300 m-auto justify-between items-center">
            <img src={logo} alt="" />    
            <nav className="flex gap-10 font-semibold">
                <NavLink to="/">Laptops</NavLink>
                <NavLink to="/shop">Shop</NavLink>
                <NavLink to="">Desktop PCs</NavLink>
                <NavLink to="">Networking Devices</NavLink>
                <NavLink to="">Printers & Scanners</NavLink>
                <NavLink to="">PC Parts</NavLink>
                <NavLink to="">All Other Products</NavLink>
                <NavLink to="">Repairs</NavLink>
            </nav>
        </header>
  )
}
