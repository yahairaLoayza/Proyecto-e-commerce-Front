import { Outlet } from "react-router-dom"
import BaseLayout from "../../shared/layouts/BaseLayout"


const BaseOutlets = () => {
  return (
    <BaseLayout>
    <Outlet/>
    </BaseLayout>
  )
}

export default BaseOutlets