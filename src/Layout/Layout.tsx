import { Outlet } from "react-router";
import Header from "../ components/widget/Header";



export default function Layout(){

    return(
        <>
        <Header/>
        <Outlet/>
        </>
    )
}