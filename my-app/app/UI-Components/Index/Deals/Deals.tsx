"use client";
import Image from "next/image";
import { StaticImageData } from "next/image";

import { Swiper , SwiperSlide} from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import Deal1 from "@/public/deal1.jpg";
import Deal2 from "@/public/deal2.jpg";
import Deal3 from "@/public/deal3.jpg";

type DealItem = {
    image:StaticImageData;
    title:string;
    desc:string;
    className?: string;
}

const  dealsData: DealItem[]= [
    {
        image: Deal1,
        title: "get 5% cashback up to $150",
        desc: "Starting at $300",
    },
    {
        image: Deal2,
        title: "the new IPhone",
        desc: "Starting at $799",
        className: "deals-wrap2",
    },
    {
        image: Deal3,
        title: "latest asus laptop",
        desc: "Starting at $890",
    },
]

import products from "@/app/JsonData/BestDeals.json";
import Link from "next/link";

import toast from "react-hot-toast";

export default function Deals() {

    const handleAddToCart  = (product : any) =>{
        let cart = JSON.parse(localStorage.getItem("cart") || "[]");

        const existingProduct = cart.find((item:any) => item.Id === product.Id);

        if (existingProduct){
            toast(`${product.title} is already in the cart!`, {
                icon:'❗',
                style:{
                    border: '1px solid #facc15',
                    padding: '16px',
                    color: '#333',
                    background: '#fffde0',
                },
            });
        } else {
            cart.push({ ...product, qty: 1});
            localStorage.setItem("cart", JSON.stringify(cart));
            window.dispatchEvent(new Event("storageUpdate"));
            toast.success(`${product.title} added to card!`);
        }
    }
  return (
    <div className="px-[8%] lg:px-[12%] py-10">
            <h1 className="text-5xl Unbounded">Today's Best Deals</h1>
        <div className="title my-10 flex flex-col lg:flex-row justify-between items-start gap-5">

            <Swiper
                slidesPerView={2}
                spaceBetween={20}
                loop={true}
                modules={[ Autoplay ]}
                autoplay = {{
                    delay:1500,
                }}
                speed={1500}
                breakpoints={{
                    1200: {slidesPerView: 2},
                    991: {slidesPerView: 2},
                    768: {slidesPerView: 2},
                    575: {slidesPerView: 1},
                    0: {slidesPerView: 1},
                }}
                className="deal-swiper"
            >
                {dealsData.map((deal , index) => (
                    <SwiperSlide>
                        <div key={index} className={`deals-wrap px-5 py-6 rounded-2xl flex flex-col lg:flex-row justify-between items-center border border-gray-100 lg:h-[250px] h-full`}>
                            <div className="w-full lg:w-1/2 deal-image">
                                <Image src={deal.image} alt={deal.title} className="hover:scale-[1.1] transition-all duration-700" />
                            </div>
                            <div className="w-full lg:w-1/2 deal-info" >
                                <h2 className="font-bold text-3xl leading-11 whitespace-pre-line">{ deal.title }</h2>
                                <h1 className="my-2 font-normal text-gray-500">{deal.desc}</h1>
                                <Link href="/UI-Components/Shop">
                                    <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-black  hover:bg-white hover:text-black hover:border hover:rounded-full hover:border-gray-500 transition-all duration-300 cursor-pointer" >Shop Now <i className="bi bi-arrow-right ps-2"></i></button>
                                </Link>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            
        </div>
        <div className="my-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
                    {products.map((product, index) => (
                        <div key={index} className="products-wrap border border-gray-300 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-all hover:border-(--prim-color) cursor-pointer duration-300">
                            <div className="relative flex justify-center items-center w-full h-50">
                                <Image src={product.image} alt={product.title} width={180} height={180} className="object-contain mt-10 hover:scale-[1.1] transition-all duration-300"></Image>
                                <div onClick={() => handleAddToCart(product)} className="absolute top-0 right-0 flex justify-between items-center mt-2">
                                    <button className="px-4 py-2 font-semibold text-(--prim-color) bg-(--prim-light) rounded-full text-md hover:bg-(--prim-color) hover:text-white cursor-pointer transition">
                                        Add <i className="bi bi-cart"></i>
                                    </button>
                                </div>
                            </div>
                            <Link
                            href={{
                                pathname: "/UI-Components/Shop",
                                query: { id: product.Id }
                            }}
                            >
                                <div className="space-y-1 mt-5 product-info">
                                    <h2 className="text-xl font-normal Unbounded my-2 hover:text-(--prim-color) transition-all duration-300 line-clamp-2">{product.title}</h2>
                                    <span className="flex items-center text-yellow-500 text-shadow-md"><i className="bi bi-star-fill me-1"></i> {product.review} </span>
                                    <div className="flex items-center gap-2">
                                        <span className="text-gray-500 text-sm line-through">{product.lessprice}</span>
                                        <span className="text-xl font-semibold ">{product.price}</span> <span className="text-gray-500 text-sm">/Qty</span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
    </div>
  )
}
