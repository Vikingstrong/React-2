import Footer from "@/components/widget/Footer";
import Header from "@/components/widget/Header";
import { Outlet } from "react-router";


export default function Layout(){

    return (
        <>
        <Header/>
        <Outlet/>
        <Footer/>
        </>
    )
}