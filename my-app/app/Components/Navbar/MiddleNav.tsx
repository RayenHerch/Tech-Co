"use client"

import Link from "next/link"
import { useEffect, useState } from "react";


const MiddleNav = () => {
        const [cartCount , setCartCount] = useState(0);
        const [wishlistCount , setWishlistCount] = useState(0);
    
        useEffect( () => {
            const loadCounts = () => {
                const cart = JSON.parse(localStorage.getItem("cart") || "[]");
                const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    
                const uniqueCart = new Set(cart.map((item: any) => item.Id));
                const uniqueWishlist = new Set(wishlist.map((item: any) => item.Id ));
    
                setCartCount(uniqueCart.size);
                setWishlistCount(uniqueWishlist.size);
            };
    
            loadCounts();
            window.addEventListener("storageUpdate", loadCounts);
            return () => window.removeEventListener("storageUpdate", loadCounts);
        }, []);
  return (
    <>
      <div className="w-full border-b border-gray-300 relative">
        <div className="flex items-center justify-between py-5 px-[8%] lg:px-[12%]">
            <Link href="#" className="text-3xl font-bold Merienda text-black">
                Tech<span className="text-(--prim-color)">&</span>Co.
            </Link>

            <div className="flex-1 ms-6 mx-0 lg:mx-6 max-w-xl relative hidden lg:flex">
                <input type="text"
                        placeholder="Search for a product or brand"
                        className="flex-1 border px-3 py-2 rounded-s-lg border-gray-400 outline-none"
                 />
                 <button className="bg-(--prim-color) text-white px-3 rounded-r cursor-pointer">
                    <i className="bi bi-search"></i>
                 </button>

            </div>
            <div className="hidden lg:flex items-center space-x-6">
                <Link href="/UI-Components/Pages/wishlist" className="relative">
                    <i className="bi bi-heart text-gray-600 text-xl hover:text-(--prim-color) hover:font transition-all duration-150"></i>
                </Link>
                
                <Link href="/UI-Components/Pages/cart" className="relative">
                    <i className="bi bi-cart text-gray-600 text-xl hover:text-(--prim-color) hover:font transition-all duration-150"></i>
                </Link>
            </div>
        </div>
      </div>
    </>
  )
}

export default MiddleNav
