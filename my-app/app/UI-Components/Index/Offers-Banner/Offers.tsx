"use client";
import Image from "next/image";
import { StaticImageData } from "next/image";
import Deal1 from "@/public/deals_1.jpg";
import Deal2 from "@/public/deals_2.jpg";
import Link from "next/link";

type DealItem = {
    image: StaticImageData;
    title: string;
    ctg: string;
    className?: string;
}

const dealsData: DealItem[] = [
    {
        image: Deal1,
        title: "Google Pixel 10 Pro",
        ctg: "Smartphones & Tablettes"
    },
    {
        image: Deal2,
        title: "Nintendo Switch 2",
        ctg: "Gaming"
    }
]

const Offers = () => {
  return (
    <div className="px-[8%] lg:px-[12%] mb-10">
      <div className="flex flex-col lg:flex-row gap-5">
        {dealsData.map((deal , index) => (
            <div key={index} className={`offer-wrap relative py-6 px-8 w-full rounded-2xl h-[300px] flex justify-between overflow-hidden items-center ${deal.className || ""}`}>
                <Image src={deal.image} alt={deal.title} fill className="object-cover object-right" priority></Image>
                <div className="absolute inset-0 bg-white/20"></div>

                <div className="absolute z-10 h-full p-8 right-0 top-0 md:w-fit w-full">
                    <p className="my-2 text-lg text-black font-normal bg-white w-fit px-2 rounded-md mb-3">
                        {deal.ctg}
                    </p>
                    <h2 className="Merienda font-bold text-black text-4xl leading-11 whitespace-pre-line pb-3">
                        {deal.title}
                    </h2>
                    <Link href="/UI-Components/Shop">
                        <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-black  hover:bg-white hover:text-black hover:border hover:rounded-full hover:border-gray-500 transition-all duration-300 cursor-pointer" >Shop Now <i className="bi bi-arrow-right ps-2"></i></button>
                    </Link>
                </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Offers
