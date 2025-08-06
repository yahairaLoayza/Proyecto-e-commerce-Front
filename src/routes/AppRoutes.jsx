import BaseOutlets from "./outlets/BaseOutlets"
import { Elements, Paths } from "./Routes"
import { Route, Routes } from "react-router-dom"

const AppRoutes = () => {
  return (
    <Routes>
        <Route element={<BaseOutlets/>}>
            <Route path={Paths.Home} element={<Elements.Home />} />
            <Route path={Paths.MenuDigital} element={<Elements.MenuDigital />} />
            <Route path={Paths.Productos} element={<Elements.Productos />} />
            <Route path={Paths.Ubicanos} element={<Elements.Ubicanos />} />
            <Route path={Paths.Carrito} element={<Elements.Carrito />} />
        </Route>
            <Route path={Paths.Login} element={<Elements.Login />} />
    </Routes>
  )
}

export default AppRoutes