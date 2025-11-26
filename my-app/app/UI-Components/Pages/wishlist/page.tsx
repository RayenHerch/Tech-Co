"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image"; 
import toast from "react-hot-toast";

type WishlistItem = {
    Id: string;
    title: string;
    price: string;
    review: string;
    qty: number;
    image: string;
}

const Wishlist = () => {
    const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);

    useEffect(() => {
        const loadWishlist = () => {
            try {
                const wishlist: WishlistItem[] = JSON.parse(localStorage.getItem("wishlist") || "[]");
                setWishlistItems(wishlist);
            } catch (error) {
                console.error("Failed to load Wishlist", error);
                setWishlistItems([]);
            }
        };

        loadWishlist();
        // Écoute les mises à jour (si un produit est ajouté ou retiré depuis un autre composant)
        window.addEventListener("storageUpdate", loadWishlist);
        return () => window.removeEventListener("storageUpdate", loadWishlist);
    }, []);

    const handleRemoveFromWishlist = (productId: string) => {
        const updatedWishlist = wishlistItems.filter((item) => item.Id !== productId);
        localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
        window.dispatchEvent(new Event("storageUpdate"));
        toast.success("Product removed from wishlist!");
    };
    
    // Fonction simple pour ajouter au panier depuis la wishlist (optionnel, mais pratique)
    const handleAddToCartFromWishlist = (product: WishlistItem) => {
        let cart = JSON.parse(localStorage.getItem("cart") || "[]");
        
        const existingProduct = cart.find((item: any) => item.Id === product.Id);

        if (existingProduct) {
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
            // Ajoute au panier avec une quantité de 1
            cart.push({ ...product, qty: 1 });
            localStorage.setItem("cart", JSON.stringify(cart));
            window.dispatchEvent(new Event("storageUpdate"));
            toast.success(`${product.title} added to cart!`);
        }
    }

    return (
        <div>
            {/* Bannière de la page */}
            <div className="px-[8%] lg:px-[12%] bg-red-300 text-white py-5">
                <div className="flex justify-between items-center">
                    <h2 className="Unbounded text-2xl">My Wishlist</h2>
                    <div className="flex">
                        <Link href="/" className="text-2xl Unbounded">Home &nbsp;:</Link>
                        <h2 className="Unbounded text-2xl text-white"> &nbsp; Wishlist</h2>
                    </div>
                </div>
            </div>
            
            {/* Contenu principal */}
            <div className="px-[8%] lg:px-[12%] py-10">
                {wishlistItems.length === 0 ? ( 
                    <p className="text bg-gray-200 px-5 py-2 rounded">Your Wishlist is empty. Start adding some products!</p> 
                ) : (
                    <>
                        
                        {/* ====================================================== */}
                        {/* A. VUE MOBILE (Cartes empilées) - Visible sur < md */}
                        {/* ====================================================== */}
                        <div className="flex flex-col gap-6 md:hidden">
                            <h3 className="text-3xl Unbounded mb-4 text-red-700">My Saved Items</h3>
                            {wishlistItems.map((item: WishlistItem) => {
                                const priceNum = parseFloat(item.price.replace(/[^0-9.-]+/g, "")) || 0;
                                
                                return (
                                    <div key={item.Id} className="border border-gray-300 p-4 rounded-lg shadow-md bg-white">
                                        
                                        {/* Image & Titre */}
                                        <div className="flex items-start gap-4 mb-4">
                                            <Image 
                                                src={item.image} 
                                                alt={item.title} 
                                                width={100}
                                                height={100}
                                                className="object-cover rounded w-24 h-24" 
                                            />
                                            <div className="flex-1">
                                                <p className="text-xl Unbounded font-semibold line-clamp-2">{item.title}</p>
                                                <p className="text-gray-500 font-bold">Price: ${priceNum.toFixed(2)}</p>
                                            </div>
                                        </div>
                                        
                                        {/* Actions */}
                                        <div className="flex justify-between items-center border-t pt-3 mt-3 gap-2">
                                            
                                            {/* Bouton Ajouter au panier */}
                                            <button 
                                                className="flex-1 py-2 text-white Unbounded font-semibold bg-blue-500 rounded hover:bg-blue-600 transition-colors" 
                                                onClick={() => handleAddToCartFromWishlist(item)}
                                            >
                                                <i className="bi bi-cart me-1"></i> Add to Cart
                                            </button>

                                            {/* Bouton Retirer */}
                                            <button 
                                                className="w-1/4 py-2 text-white Unbounded font-semibold bg-red-500 rounded hover:bg-red-600 transition-colors" 
                                                onClick={() => handleRemoveFromWishlist(item.Id)}
                                            >
                                                <i className="bi bi-trash"></i>
                                            </button>

                                        </div>

                                    </div>
                                )
                            })}
                        </div>
                        
                        {/* ====================================================== */}
                        {/* B. VUE ORDINATEUR (Tableau classique) - Visible sur >= md */}
                        {/* ====================================================== */}
                        <div className="overflow-x-auto hidden md:block">
                            <table className="min-w-full bg-white border border-gray-300 rounded">
                                <thead className="bg-red-300 text-white">
                                    <tr>
                                        <th className="py-3 px-4 Unbounded font-normal text-left">Product</th>
                                        <th className="py-3 px-4 Unbounded font-normal text-left">Price</th>
                                        <th className="py-3 px-4 Unbounded font-normal text-left">Action</th>
                                        <th className="py-3 px-4 Unbounded font-normal text-left">Delete</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {wishlistItems.map((item:WishlistItem) => {
                                        const priceNum = parseFloat(item.price.replace(/[^0-9.-]+/g, "")) || 0;
                                        return(
                                            <tr key={item.Id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                                                
                                                {/* Produit */}
                                                <td className="py-3 px-4 flex items-center gap-4">
                                                    <Image 
                                                        src={item.image} 
                                                        alt={item.title} 
                                                        width={80}
                                                        height={80}
                                                        className="object-contain rounded" 
                                                    />
                                                    <p className="font-medium Unbounded text-sm">{item.title}</p>
                                                </td>

                                                {/* Prix */}
                                                <td className="py-3 px-4 Unbounded font-semibold">${priceNum.toFixed(2)}</td>
                                                
                                                {/* Action (Ajouter au panier) */}
                                                <td className="py-3 px-4">
                                                    <button 
                                                        className="text-white Unbounded p-2 text-sm bg-blue-500 rounded hover:bg-blue-600 cursor-pointer transition-colors" 
                                                        onClick={() => handleAddToCartFromWishlist(item)}
                                                    >
                                                        <i className="bi bi-cart me-1"></i> Add to Cart
                                                    </button>
                                                </td>

                                                {/* Suppression */}
                                                <td className="py-3 px-4">
                                                    <button 
                                                        className="text-white Unbounded p-2 text-sm bg-red-500 rounded hover:bg-red-600 cursor-pointer transition-colors" 
                                                        onClick={()=> handleRemoveFromWishlist(item.Id)}
                                                    >
                                                        <i className="bi bi-trash"></i> Delete
                                                    </button>
                                                </td>

                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default Wishlist;