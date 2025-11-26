"use client";

import Image from "next/image";
import Link from "next/link";
import {Swiper, SwiperSlide} from "swiper/react";
import {EffectFade, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";


const Hero = () => {

  return (
    <div className="px-[8%] lg:px-[12%] py-5">
      <div className="relatie Hero flex items-center gap-5">
        <Swiper 
            slidesPerView={1}
            loop={true}
            effect="fade"
            fadeEffect={{crossFade: true}}
            modules={[Navigation, EffectFade]}
            className="h-full hero-swiper"
        >
            <SwiperSlide>
                <div className="hero-wrap relative w-full rounded-2xl overflow-hidden border border-gray-200 h-full flex flex-col lg:flex-row items-center justify-between bg-[url('/hero1.jpg')] bg-cover bg-center">
                    <div className="w-full p-5 z-3 h-full flex justify-center items-start flex-col">
                        <h1 className="Merienda text-4xl leading-15 lg:leading-20 lg:txt-3.6rem font-bold">
                            iPhone 17 Pro Max <br /> <span className="bg-(--prim-color) px-2 rounded-2xl text-white">redefining</span> power and elegance
                        </h1>
                        <p className="w-[80%] my-3">faster, smarter, sharper than ever.</p>
                        <Link href="/UI-Components/Shop">
                            <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-(--prim-color)  hover:bg-white hover:text-(--prim-color) transition-all duration-300 cursor-pointer" >Shop Now <i className="bi bi-cart3 ps-2"></i></button>
                        </Link>
                    </div>
                </div>
            </SwiperSlide>
            
            <SwiperSlide>
                <div className="hero-wrap relative w-full rounded-2xl overflow-hidden border border-gray-200 h-full flex flex-col lg:flex-row items-center justify-between bg-[url('/hero2.jpg')] bg-cover bg-center">
                    <div className="w-full p-5 z-3 h-full flex justify-center items-start flex-col">
                        <h1 className="Merienda text-4xl leading-15 lg:leading-20 lg:txt-3.6rem font-bold">
                            Bobvr Z4 <br /> <span className="bg-(--prim-color) px-2 rounded-2xl text-white">Virtual Reality</span> <br /> 3D Glasses
                        </h1>
                        <p className="w-[80%] my-3">Virtual reality through a new lens.</p>
                        <Link href="/UI-Components/Shop">
                            <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-(--prim-color)  hover:bg-white hover:text-(--prim-color) transition-all duration-300 cursor-pointer" >Shop Now <i className="bi bi-cart3 ps-2"></i></button>
                        </Link>
                    </div>
                </div>
            </SwiperSlide>


        </Swiper>
      </div>
    </div>
  )
}

export default Hero
