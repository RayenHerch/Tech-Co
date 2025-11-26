import Footer from "@/app/Components/Footer/Footer"
import Cart from "../Pages/cart/page"
import Banner from "./Banner/Banner"
import Brands from "./Brands/Brands"
import Category from "./Categories/Category"
import Deals from "./Deals/Deals"
import Hero from "./Header/Hero"
import Offers from "./Offers-Banner/Offers"
import Banners from "./Promotion-Banner/Banners"
import TopSelling from "./TopSelling/TopSelling"

const index = () => {
  return (
    <>
        <Hero />
        <Category />
        <Banners />
        <Deals />
        <Offers />
        <Banner/>
        <Brands />
        <TopSelling />
        <Footer/>
    </>
  )
}

export default index
