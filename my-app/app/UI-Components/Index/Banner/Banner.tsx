import Image, { StaticImageData } from "next/image";
import Link from "next/link";

import B1 from "@/public/Banner-1.png";

const Banner = () => {
  return (
    <div>
        <div className="px-[8%] lg:px-[12%] py-10">
            <div className="banner h-auto lg:h-[190px] relative rounded-2xl flex justify-center items-center hover:shadow-red-400 hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col items-start w-full px-10">
                    <h1 className="text-white text-4xl leading-15 Merienda">
                        Flash Sale: Save Up to 40% Today Only
                    </h1>
                    <p>
                        <span className="bg-white text-(--prim-color) p-1 rounded" >Use Code: QUICK40</span>
                        *Selection of items only. Limited stock available.
                    </p>
                    
                    <Link href="/UI-Components/Shop">
                        <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-black  hover:bg-white hover:text-black hover:border hover:rounded-full hover:border-gray-500 transition-all duration-300 cursor-pointer" >Shop Now <i className="bi bi-arrow-right ps-2"></i></button>
                    </Link>
                </div>
                <div className="h-full w-[30%] absolute right-10 overflow-hidden lg:flex">
                    <Image src={B1} alt="gaming" className="banner-img2 h-full object-cover" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Banner
