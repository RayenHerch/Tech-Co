"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

type CheckoutItem = {
    Id: string;
    title: string;
    price: string;
    qty: number;
    image: string;
}

const Checkout = () => {
    const [cartItems, setCartItems] = useState<CheckoutItem[]>([]);
    const [subtotal, setSubtotal] = useState<number>(0);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);

    // Variables de coût fixes
    const estimatedTaxes = 10;
    const shipping = 5; 
    const total = subtotal + estimatedTaxes + shipping;

    // État pour les données du formulaire
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        address: '',
        city: '',
        zipCode: '',
        country: '',
        paymentMethod: 'credit_card', // Valeur par défaut
    });

    // Gestion du chargement du panier et du calcul du sous-total
    useEffect(() => {
        const loadCart = () => {
            try {
                const cart: CheckoutItem[] = JSON.parse(localStorage.getItem("cart") || "[]");
                setCartItems(cart);

                const totalCalc = cart.reduce((acc: number, item: CheckoutItem) => {
                    const quantity = item.qty ?? 1;
                    // Assurez-vous que l'extraction du prix fonctionne
                    const priceNum = parseFloat(item.price.replace(/[^0-9.-]+/g, "")) || 0;
                    return acc + priceNum * quantity;
                }, 0);

                setSubtotal(totalCalc);
            } catch (error) {
                console.error("Failed to load Cart for Checkout", error);
                setCartItems([]);
                setSubtotal(0);
            }
        };

        loadCart();
        // Optionnel: écouter les mises à jour si l'utilisateur change d'onglet
        window.addEventListener("storageUpdate", loadCart);
        return () => window.removeEventListener("storageUpdate", loadCart);
    }, []);

    // Gère les changements dans les champs du formulaire
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Gère la soumission de la commande
    const handleSubmitOrder = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (cartItems.length === 0) {
            toast.error("Your cart is empty. Cannot place an order.");
            return;
        }

        setIsProcessing(true);
        
        // Simuler le traitement de la commande
        setTimeout(() => {
            console.log("Order submitted:", { formData, total, cartItems });

            // Nettoyage après succès
            localStorage.removeItem("cart");
            window.dispatchEvent(new Event("storageUpdate"));

            toast.success("Order placed successfully! Thank you.");
            // Redirection vers une page de confirmation si nécessaire
            // router.push('/confirmation'); 

            setIsProcessing(false);
            setCartItems([]); // Vide l'état du panier local
            setSubtotal(0);  // Réinitialise le sous-total

        }, 2000);
    };

    if (cartItems.length === 0 && subtotal === 0) {
         return (
             <div className="px-[8%] lg:px-[12%] py-20 text-center">
                 <h2 className="Unbounded text-3xl mb-4 text-red-600">Checkout</h2>
                 <p className="text bg-gray-200 px-5 py-2 rounded inline-block">Your cart is empty. Please add items before checking out.</p>
                 <Link href="/" className="block mt-4 text-blue-500 hover:underline">Go back to shopping</Link>
             </div>
         );
     }


    return (
        <div>
            {/* Bannière de la page */}
            <div className="px-[8%] lg:px-[12%] bg-red-300 text-white py-5">
                <div className="flex justify-between items-center">
                    <h2 className="Unbounded text-2xl">Checkout</h2>
                    <div className="flex">
                        <Link href="/" className="text-2xl Unbounded">Home &nbsp;:</Link>
                        <h2 className="Unbounded text-2xl text-white"> &nbsp; Checkout</h2>
                    </div>
                </div>
            </div>
            
            {/* Contenu principal */}
            <div className="px-[8%] lg:px-[12%] py-10">
                <div className="flex flex-col lg:flex-row gap-10">
                    
                    {/* 1. Formulaire de Paiement et Livraison (Colonne de Gauche) */}
                    <div className="lg:w-2/3">
                        <h2 className="Unbounded text-3xl mb-6 text-red-700">Shipping & Payment Details</h2>
                        
                        <form onSubmit={handleSubmitOrder} className="space-y-6">
                            
                            {/* Détails de Livraison */}
                            <div className="p-6 border border-gray-200 rounded-lg shadow-md bg-white">
                                <h3 className="Unbounded text-xl mb-4 border-b pb-2">Shipping Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input 
                                        type="text" 
                                        name="fullName" 
                                        placeholder="Full Name" 
                                        value={formData.fullName} 
                                        onChange={handleInputChange} 
                                        required 
                                        className="p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500"
                                    />
                                    <input 
                                        type="email" 
                                        name="email" 
                                        placeholder="Email Address" 
                                        value={formData.email} 
                                        onChange={handleInputChange} 
                                        required 
                                        className="p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500"
                                    />
                                    <input 
                                        type="text" 
                                        name="address" 
                                        placeholder="Address" 
                                        value={formData.address} 
                                        onChange={handleInputChange} 
                                        required 
                                        className="p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500 md:col-span-2"
                                    />
                                    <input 
                                        type="text" 
                                        name="city" 
                                        placeholder="City" 
                                        value={formData.city} 
                                        onChange={handleInputChange} 
                                        required 
                                        className="p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500"
                                    />
                                    <input 
                                        type="text" 
                                        name="zipCode" 
                                        placeholder="Zip Code" 
                                        value={formData.zipCode} 
                                        onChange={handleInputChange} 
                                        required 
                                        className="p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500"
                                    />
                                    <select 
                                        name="country" 
                                        value={formData.country} 
                                        onChange={handleInputChange} 
                                        required 
                                        className="p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500 md:col-span-2 bg-white"
                                    >
                                        <option value="">Select Country...</option>
                                        <option value="US">United States</option>
                                        <option value="CA">Canada</option>
                                        <option value="FR">France</option>
                                        <option value="TN">Tunisia</option>
                                    </select>
                                </div>
                            </div>

                            {/* Méthode de Paiement */}
                            <div className="p-6 border border-gray-200 rounded-lg shadow-md bg-white">
                                <h3 className="Unbounded text-xl mb-4 border-b pb-2">Payment Method</h3>
                                <div className="space-y-3">
                                    <label className="flex items-center space-x-3 p-3 border rounded cursor-pointer hover:bg-gray-50">
                                        <input 
                                            type="radio" 
                                            name="paymentMethod" 
                                            value="credit_card" 
                                            checked={formData.paymentMethod === 'credit_card'}
                                            onChange={handleInputChange} 
                                            className="form-radio text-red-500"
                                        />
                                        <span className="font-medium">Credit Card / Debit Card</span>
                                        <i className="bi bi-credit-card ms-auto text-xl text-gray-600"></i>
                                    </label>
                                    <label className="flex items-center space-x-3 p-3 border rounded cursor-pointer hover:bg-gray-50">
                                        <input 
                                            type="radio" 
                                            name="paymentMethod" 
                                            value="paypal" 
                                            checked={formData.paymentMethod === 'paypal'}
                                            onChange={handleInputChange} 
                                            className="form-radio text-red-500"
                                        />
                                        <span className="font-medium">PayPal</span>
                                        <i className="bi bi-paypal ms-auto text-xl text-gray-600"></i>
                                    </label>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* 2. Résumé de la commande (Colonne de Droite) */}
                    <div className="lg:w-1/3">
                         <div className="p-6 border border-gray-300 rounded-lg shadow-lg bg-gray-50">
                            <h3 className="Unbounded text-2xl border-b pb-3 mb-4 text-red-700">Order Summary ({cartItems.length} items)</h3>
                            
                            {/* Liste des articles dans la commande (version compacte) */}
                            <div className="mb-4 max-h-48 overflow-y-auto space-y-2 border-b pb-4">
                                {cartItems.map((item) => {
                                    const priceNum = parseFloat(item.price.replace(/[^0-9.-]+/g, "")) || 0;
                                    const itemSubtotal = priceNum * (item.qty ?? 1);
                                    return (
                                        <div key={item.Id} className="flex justify-between items-center text-sm">
                                            <span className="line-clamp-1">{item.title} ({item.qty})</span>
                                            <span className="font-semibold">${itemSubtotal.toFixed(2)}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Détails du Total */}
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

                            <button 
                                type="submit"
                                form="checkout-form" // Lier le bouton au formulaire
                                onClick={handleSubmitOrder}
                                disabled={isProcessing || cartItems.length === 0}
                                className={`mt-6 w-full py-3 Unbounded font-bold rounded-full transition-colors ${
                                    isProcessing || cartItems.length === 0
                                        ? 'bg-gray-400 cursor-not-allowed text-gray-700'
                                        : 'bg-red-500 text-white hover:bg-red-600'
                                }`}
                            >
                                {isProcessing ? 'Processing...' : `Place Order (${total.toFixed(2)}$)`}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Checkout;