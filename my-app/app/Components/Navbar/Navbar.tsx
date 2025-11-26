import ButtomNav from "./ButtomNav"
import MiddleNav from "./MiddleNav"
import Topnav from "./Topnav"


const Navbar = () => {
  return (
    <>
      <header className="w-full">
        <Topnav/>
        <MiddleNav />
        <ButtomNav />
      </header>
    </>
  )
}

export default Navbar
