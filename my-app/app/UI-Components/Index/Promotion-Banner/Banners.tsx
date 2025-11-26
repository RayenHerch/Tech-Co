import Image, { StaticImageData} from "next/image";

import promotionalBanner1 from "@/public/promotional1.jpg";
import promotionalBanner2 from "@/public/promotional2.jpg";
import promotionalBanner3 from "@/public/promotional3.jpg";
import Link from "next/link";

type BannerType = {
    image: StaticImageData;
    heading: string;
}

const banners: BannerType[] = [
    { image: promotionalBanner1, heading: "Manette PS5"},
    { image: promotionalBanner2, heading: "Samsung Galaxy S24 Ultra"},
    { image: promotionalBanner3, heading: "MacBook Air M4"},
]
const Banners = () => {
  return (
    <div className="px-[8%] lg:px-[12%] py-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {banners.map((banner, index) =>(
                <div key={index} className="relative h-[280px] rounded-lg overflow-hidden">
                 <Image src={banner.image} alt={`Banner ${index +1}`} className="w-full h-full"></Image>
                 <div className="absolute top-0 left-0 h-full  w-full bg-black opacity-2"></div>
                 <div className="banner-content absolute bottom-[5%] left-[5%]">
                    <h2 className="Merienda font-bold text-2xl leading-11 whitespace-pre-line bg-(--prim-color) px-2 text-white rounded-lg">
                        {banner.heading}
                    </h2>
                    <Link href="/UI-Components/Shop">
                        <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-(--prim-color)  hover:bg-white hover:text-(--prim-color) transition-all duration-300 cursor-pointer" >Shop Now <i className="bi bi-cart3 ps-2"></i></button>
                    </Link>
                 </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Banners
