"use client";
import Image from "next/image";
import { StaticImageData } from "next/image";

import { Swiper , SwiperSlide} from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
                                                  
import Category1 from "@/public/Category1.png";
import Category2 from "@/public/Category2.png";
import Category3 from "@/public/Category3.png";
import Category4 from "@/public/Category4.png";
import Category5 from "@/public/Category5.png";
import Category6 from "@/public/Category6.png";
import Category7 from "@/public/Category7.png";
import Category8 from "@/public/Category8.png";

type CategoryType = {
    image: StaticImageData;
    title: string;
    products: string;
}

const categories: CategoryType[]=[
    { image: Category1, title:"Ordinateurs & Accessoires", products:"125 products"},
    { image: Category2, title:"Smartphones & Tablettes", products:"95 products"},
    { image: Category3, title:"TV, Audio & Vidéo", products:"78 products"},
    { image: Category4, title:"Gaming", products:"46 products"},
    { image: Category5, title:"Électroménager", products:"104 products"},
    { image: Category6, title:"Réseau & Connectivité", products:"85 products"},
    { image: Category7, title:"Périphériques informatique", products:"72 products"},
    { image: Category8, title:"Sécurité & Smart Home", products:"87 products"},
]

const Category = () => {
  return (
    <div className="px-[8%] lg:px-[12%] py-10">
      <Swiper
        slidesPerView={6}
        spaceBetween={20}
        loop={true}
        modules={[ Autoplay ]}
        autoplay = {{
            delay:1500,
        }}
        speed={1500}
        breakpoints={{
            1400: {slidesPerView: 5},
            1200: {slidesPerView: 4.5},
            900: {slidesPerView: 4},
            768: {slidesPerView: 3},
            575: {slidesPerView: 2},
            0: {slidesPerView: 1},
        }}
        className="ctg-swiper"
      >
            {categories.map((Category, index) => (
                <SwiperSlide key={index}>
                <div className="category-wrap flex flex-col justify-center items-center cursor-pointer shadow-xl bg-white p-3 h-[250px] rounded-lg">
                    <div className="category-image h-[130px]">
                        <Image src={Category.image} alt={Category.title} className="transition-all duration-300 h-full object-contain"/>
                    </div>
                    <div className="category-info my-2 text-center">
                        <h2 className="text-lg Unbounded hover:text-(--prim-color) transition-all duration-300">{Category.title}</h2>
                        <p className="text-gray-500">{Category.products}</p>
                    </div>
                </div>
                </SwiperSlide>
            ))}
      </Swiper>
    </div>
  )
}

export default Category
