"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import products from "@/app/JsonData/TopSelling.json";
import Link from "next/link";
import toast from "react-hot-toast";

const TopSelling = () => {
    const [wishlistItems, setWishlistItems] = useState<any[]>([]);

    useEffect(() => {
        const updateWishlistState = () => {
            const storedWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
            setWishlistItems(storedWishlist);
        };

        updateWishlistState();

        window.addEventListener("storageUpdate", updateWishlistState);
        
        return () => {
            window.removeEventListener("storageUpdate", updateWishlistState);
        };
    }, []);

    const isInWishlist = (productId: string) => {
        return wishlistItems.some(item => item.Id === productId);
    };

    const handleAddToCart = (product: any) => {
        let cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const existingProduct = cart.find((item: any) => item.Id === product.Id);

        if (existingProduct) {
            toast(`${product.title} est déjà dans le panier !`, {
                icon: '❗',
                style: {
                    border: '1px solid #facc15',
                    padding: '16px',
                    color: '#333',
                    background: '#fffde0',
                },
            });
        } else {
            cart.push({ ...product, qty: 1 });
            localStorage.setItem("cart", JSON.stringify(cart));
            window.dispatchEvent(new Event("storageUpdate"));
            toast.success(`${product.title} ajouté au panier !`);
        }
    }

    const handleAddToWishList = (product: any) => {
        let currentWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
        const productId = product.Id;

        const existingProductIndex = currentWishlist.findIndex((item: any) => item.Id === productId);

        if (existingProductIndex !== -1) {
            currentWishlist.splice(existingProductIndex, 1);
            toast.error(`${product.title} retiré de la liste de souhaits !`);
        } else {
            currentWishlist.push({ ...product, qty: 1 });
            toast.success(`${product.title} ajouté à la liste de souhaits !`);
        }

        localStorage.setItem("wishlist", JSON.stringify(currentWishlist));
        window.dispatchEvent(new Event("storageUpdate"));
        setWishlistItems(currentWishlist);
    }

    return (
        <div className="px-[8%] lg:px-[12%] py-10">
            <h1 className="text-5xl Unbounded">Top Selling Products</h1>
            
            <div className="title my-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product, index) => {
                    const isProductInWishlist = isInWishlist(product.Id);
                    const heartIconClass = isProductInWishlist 
                        ? "bi bi-heart-fill text-red-500"
                        : "bi bi-heart text-gray-400 hover:text-red-500";
                    
                    return (
                        <div 
                            key={`${product.Id}-${index}`} 
                            className="product-wrap border border-gray-300 p-4 bg-white shadow-sm hover:shadow-lg hover:border-(--prim-color)   cursor-pointer flex flex-col justify-between transition-all duration-300"
                        >
                            
                            <div className="relative flex justify-center items-center w-full h-auto">
                                
                                <button
                                    onClick={() => handleAddToWishList(product)} 
                                    className="absolute top-0 right-0 p-2 text-2xl transition-colors z-10"
                                    aria-label="Ajouter à la liste de souhaits"
                                >
                                    <i className={heartIconClass}></i>
                                </button>

                                <Link href={`/product/${product.Id}`}>
                                    <Image 
                                        src={product.image} 
                                        alt={product.title} 
                                        width={180} 
                                        height={180} 
                                        className="object-contain mt-10 hover:scale-[1.1] transition-all duration-300 mx-auto"
                                    />
                                </Link>
                            </div>

                            <div className="text-center mt-5">
                                <p className="text-lg font-semibold h-12 overflow-hidden hover:text-(--prim-color)">
                                        {product.title}
                                </p>
                                <p className="text-xl font-bold text-gray-900 mt-1">
                                    {product.price || "N/A"}
                                </p>
                                <p className="text-x font-bold line-through  text-gray-300 mt-1">
                                    {product.lessprice}
                                </p>
                                <span className="flex items-center text-yellow-500 text-shadow-md"><i className="bi bi-star-fill me-1"></i> {product.review} </span>
                            </div>
                            
                            <div className="mt-4 w-full">
                                 <button 
                                    onClick={() => handleAddToCart(product)} 
                                    className="w-full px-4 py-2 font-semibold text-(--prim-color) bg-(--prim-light) rounded-full text-md hover:bg-(--prim-color) hover:text-white cursor-pointer transition-all duration-300"
                                >
                                    Add <i className="bi bi-cart"></i>
                                </button>
                            </div>
                            
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default TopSelling