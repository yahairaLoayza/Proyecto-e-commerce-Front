import Navbar from "../../components/Navbar"


const BaseLayout = ({children}) => {
  return (
    <>
    <div>
        <div>
            <Navbar/>
        </div>
        <div>
            {children}
        </div>
    </div>
    </>
  )
}

export default BaseLayout