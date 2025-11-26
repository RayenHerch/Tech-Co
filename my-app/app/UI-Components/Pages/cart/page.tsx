"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image"; // Import nécessaire pour Next.js Image
import toast from "react-hot-toast";

type CartItem = {
    Id: string;
    title: string;
    price: string;
    review: string;
    qty: number;
    image: string;
}

const Cart = () => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [subtotal, setSubtotal] = useState<number>(0);

    const estimatedTaxes = 10;
    const shipping = 5;

    useEffect(() => {
        const loadCart = () => {
            try{
                const cart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");
                setCartItems(cart);

                const total = cart.reduce((acc: number, item:CartItem) =>{
                    const quantity = item.qty ?? 1;
                    const priceNum = parseFloat(item.price.replace(/[^0-9.-]+/g, "")) || 0;
                    return acc + priceNum * quantity;
                }, 0);

                setSubtotal(total);
            }catch (error){
                console.error("Failed to load Cart", error);
                setCartItems([]);
                setSubtotal(0);
            }
        };

        loadCart();
        window.addEventListener("storageUpdate", loadCart);
        return() => window.removeEventListener("storageUpdate", loadCart);
    }, [])

    const handleRemove = (productId: string) =>{
        const updatedCart = cartItems.filter((item) => item.Id !== productId);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        window.dispatchEvent(new Event("storageUpdate"));
        toast.success("Product removed from cart!");
    };

    const handleQtyChange = (productId:string, qty:number)=>{
        const updatedCart= cartItems.map((item) =>
            item.Id === productId ? {...item, qty } : item
        );
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        window.dispatchEvent(new Event("storageUpdate"));
    };
    
    const total = subtotal + estimatedTaxes + shipping;

    // Composant de quantité réutilisable
    const QuantityControls = ({ item }: { item: CartItem }) => (
        <div className="flex items-center border border-gray-300 w-28 rounded">
            <button 
                className="px-3 py-1 text-lg cursor-pointer text-gray-700 hover:bg-gray-100 transition-colors" 
                onClick={() => handleQtyChange(item.Id, Math.max(1, item.qty - 1))}
            >
                -
            </button>
            <span className="px-3 py-1 text-center flex-1 font-semibold">{item.qty ?? 1}</span>
            <button 
                className="px-3 py-1 text-lg cursor-pointer text-gray-700 hover:bg-gray-100 transition-colors" 
                onClick={() => handleQtyChange(item.Id, Math.max(1, (item.qty ?? 1) + 1))}
            >
                +
            </button>
        </div>
    );
    
    return (
        <div>
            <div className="px-[8%] lg:px-[12%] bg-red-300 text-white py-5">
                <div className="flex justify-between items-center">
                    <h2 className="Unbounded text-2xl">Shopping Cart</h2>
                    <div className="flex">
                        <Link href="/" className="text-2xl Unbounded">Home &nbsp;:</Link>
                        <h2 className="Unbounded text-2xl text-white"> &nbsp; Cart</h2>
                    </div>
                </div>
            </div>
            
            <div className="px-[8%] lg:px-[12%] py-10">
                {cartItems.length === 0 ? ( 
                    <p className="text bg-red-200 px-5 py-2 rounded">Your Cart is empty!</p> 
                ) : (
                    <div className="flex flex-col xl:flex-row gap-10">
                        
                        {/* ****************************************************** */}
                        {/* 1. VUE PRINCIPALE DU PANIER (Mobile & Desktop) */}
                        {/* ****************************************************** */}
                        <div className="flex-1">
                            
                            
                            {/* ====================================================== */}
                            {/* A. VUE MOBILE (Cartes empilées) - Visible sur < md */}
                            {/* ====================================================== */}
                            <div className="flex flex-col gap-6 md:hidden">
                                <h3 className="text-3xl Unbounded mb-4 text-red-700">Your Items</h3>
                                {cartItems.map((item: CartItem) => {
                                    const quantity = item.qty ?? 1;
                                    const priceNum = parseFloat(item.price.replace(/[^0-9.-]+/g, "")) || 0;
                                    const itemSubtotal = priceNum * quantity;
                                    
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
                                                    <p className="text-gray-500">Price: ${priceNum.toFixed(2)}</p>
                                                </div>
                                            </div>
                                            
                                            {/* Détails et Contrôles */}
                                            <div className="flex justify-between items-center border-t pt-3 mt-3">
                                                <div>
                                                    <p className="text-sm text-gray-600 mb-2">Quantity</p>
                                                    <QuantityControls item={item} />
                                                </div>
                                                
                                                <div className="text-right">
                                                    <p className="text-sm text-gray-600">Subtotal</p>
                                                    <p className="text-2xl Unbounded font-bold text-red-500">${itemSubtotal.toFixed(2)}</p>
                                                </div>
                                            </div>

                                            {/* Bouton de suppression */}
                                            <button 
                                                className="mt-4 w-full py-2 text-white Unbounded font-semibold bg-red-500 rounded hover:bg-red-600 transition-colors" 
                                                onClick={() => handleRemove(item.Id)}
                                            >
                                                <i className="bi bi-trash me-2"></i> Remove
                                            </button>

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
                                            <th className="py-3 px-4 Unbounded font-normal text-left">Quantity</th>
                                            <th className="py-3 px-4 Unbounded font-normal text-left">Subtotal</th>
                                            <th className="py-3 px-4 Unbounded font-normal text-left">Delete</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cartItems.map((item:CartItem) => {
                                            const quantity=item.qty??1;
                                            const priceNum = parseFloat(item.price.replace(/[^0-9.-]+/g, "")) || 0;
                                            const itemSubtotal = priceNum * quantity;
                                            return(
                                                <tr key={item.Id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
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
                                                    <td className="py-3 px-4 Unbounded">${priceNum.toFixed(2)}</td>
                                                    <td className="py-3 px-4">
                                                        <QuantityControls item={item} />
                                                    </td>
                                                    <td className="py-3 px-4 Unbounded font-semibold">${itemSubtotal.toFixed(2)}</td>
                                                    <td className="py-3 px-4 text-center">
                                                        <button 
                                                            className="text-white Unbounded p-2 text-sm bg-red-500 rounded hover:bg-red-600 cursor-pointer transition-colors" 
                                                            onClick={()=> handleRemove(item.Id)}
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* ****************************************************** */}
                        {/* 2. RÉSUMÉ DE LA COMMANDE (Visible sur tous les écrans) */}
                        {/* ****************************************************** */}
                        <div className="w-full xl:w-96 p-6 border border-gray-300 rounded-lg shadow-lg bg-gray-50 sticky top-4">
                            <h3 className="Unbounded text-2xl border-b pb-3 mb-4 text-red-700">Order Summary</h3>
                            
                            <div className="space-y-3">
                                <div className="flex justify-between text-lg">
                                    <span>Subtotal:</span>
                                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-lg">
                                    <span>Shipping:</span>
                                    <span className="font-semibold">${shipping.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-lg border-b pb-3">
                                    <span>Estimated Taxes:</span>
                                    <span className="font-semibold">${estimatedTaxes.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-2xl font-bold pt-2 Unbounded text-red-700">
                                    <span>Order Total:</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <Link href="/UI-Components/Pages/checkout">
                                <button className="mt-6 w-full py-3 bg-red-500 text-white Unbounded font-bold rounded-full hover:bg-red-600 transition-colors">
                                    Proceed to Checkout
                                </button>
                            </Link>
                        </div>

                    </div>
                )}
            </div>
        </div>
    )
}

export default Cart;