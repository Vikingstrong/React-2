import { Outlet } from "react-router";
import Header from "../components/widget/Header";
import Footer from "../components/widget/Footer";


export default function Layout(){

    return(
        <>
            <Header/>
            <Outlet/>
            <Footer/>
        </>
    )
}