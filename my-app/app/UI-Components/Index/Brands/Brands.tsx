"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css"

import Image from "next/image";

import L1 from "@/public/LG.webp";
import L2 from "@/public/asus.png";
import L3 from "@/public/condor.png";
import L4 from "@/public/hp.png";
import L5 from "@/public/lenovo.png";
import L6 from "@/public/msi.webp";
import L7 from "@/public/red-dragon.png";


const brands = [L1, L2, L3, L4, L5, L6, L7]
const Brands = () => {
  return (
    <div>
        <div className="px-[8%] lg:px-[12%] py-10">
            <div className="bg-(--prim-light) p-3 rounded-2xl">
                <div className="titl w-full my-10 flex justify-center items-center gap-5">
                    <h1 className="text-4xl lg:text-5xl Unbounded">Our Brands</h1>
                </div>
                <Swiper spaceBetween={10} slidesPerView={5} loop={true} centeredSlides={true}  freeMode={true} allowTouchMove={false} speed={4000} modules={[Autoplay]} autoplay={{delay:0, disableOnInteraction: false,}} breakpoints={{1400:{slidesPerView:5}, 1000:{slidesPerView:4}, 768:{slidesPerView:3}, 500:{slidesPerView:2}, 0:{slidesPerView:1},}} className="w-full" >
                    {brands.map((brand, index) => (
                        <SwiperSlide key={index} className="flex justify-center items-center">
                            <Image src={brand} alt={`Brand ${index +1}`} width={160} height={160} className="object-contain cursor-pointer hover:scale-95 transition-all h-15 duration-300 bg-white rounded-xl"></Image>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    </div>
)}

export default Brands
