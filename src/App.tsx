import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Layout/Layout";
import { lazy } from "react";


const HomePg = lazy(() => import("./pages/Home"))
const ShopPg = lazy(() => import("./pages/Shop"))

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children:[
            {
                index: true,
                element: <HomePg/>
            },
            {
                path: "/shop",
                element: <ShopPg/>
            }
        ]
    }
])

export default function App(){
 
    return(
        <RouterProvider router={router}></RouterProvider>
    )
}