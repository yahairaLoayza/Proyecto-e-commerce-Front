import { lazy } from "react"



export const Elements = {
    Home: lazy(()=> import("../pages/Home")),
    MenuDigital: lazy(()=> import("../pages/MenuDigital")),
    Productos: lazy(()=> import("../pages/Productos")),
    Ubicanos: lazy(()=> import("../pages/Ubicanos")),
    Carrito: lazy(() => import("../pages/Carrito")),
    Login: lazy(() => import("../pages/Login")),

}

export const Paths = {
    Home: "/",
    MenuDigital: "/MenuDigital",
    Productos: "/Productos",
    Ubicanos: "/Ubicanos",
    Carrito: "/Carrito",
    Login: "/Login",


}