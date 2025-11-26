"use client";

import { useSearchParams } from "next/navigation";
import Arrivals from "@/app/JsonData/Arrivals.json";
import BestDeals from "@/app/JsonData/BestDeals.json";
import BestSales from "@/app/JsonData/BestSales.json";
import HotDeals from "@/app/JsonData/HotDeals.json";
import TopSelling from "@/app/JsonData/TopSelling.json";

import React, { useState, useMemo } from 'react';
import { ShoppingCart, Heart, Star, Filter, ChevronDown, Search, Menu, X } from 'lucide-react';
// Make sure to install a toast library (e.g., npm install sonner)
import toast from "react-hot-toast"; 

const ALL_PRODUCTS = [...Arrivals, ...BestDeals, ...BestSales, ...HotDeals, ...TopSelling];

const ProductCard = ({ product }: { product: any }) => {
  // 1. Logic Helper
  const calculateProgress = (soldStr: string) => {
    try {
      const [sold, total] = soldStr.split('/').map(Number);
      if (!total) return 0;
      return Math.min((sold / total) * 100, 100);
    } catch (e) {
      return 0;
    }
  };

  const progress = calculateProgress(product.sold);

  // 2. Handle Add To Cart (Moved BEFORE the return statement)
  const handleAddToCart = (product: any) => {
    // Safety check for localStorage in SSR/Next.js
    if (typeof window === "undefined") return;

    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingProduct = cart.find((item: any) => item.Id === product.Id);

    if (existingProduct) {
      toast(`${product.title} est déjà dans le panier !`, {
        // icon: '❗', // specific to some toast libs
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
  };

  return (
    <div className="group bg-white rounded-2xl border border-pink-100 overflow-hidden hover:shadow-xl hover:shadow-pink-100 transition-all duration-300 flex flex-col h-full relative">
      {product.lessprice && (
        <div className="absolute top-3 left-3 bg-(--prim-color) text-white text-xs font-bold px-2 py-1 rounded-full z-10 shadow-sm">
          Sale
        </div>
      )}

      <div className="relative h-64 w-full overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x400?text=Product";
          }}
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col grow">
        <div className="text-xs font-medium text-(--prim-color) mb-1">{product.ctg}</div>
        <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-2 leading-tight group-hover:text-(--prim-color) transition-colors">
          {product.title}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="currentColor" />
            ))}
          </div>
          <span className="text-gray-400 text-xs">{product.review} Reviews</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4 mt-auto">
          <span className="text-xl font-extrabold text-(--prim-color)">{product.price}</span>
          <span className="text-sm text-gray-400 line-through font-medium">{product.lessprice}</span>
        </div>

        {/* Action Button */}
        <div className="mt-4 w-full">
          <button 
            onClick={() => handleAddToCart(product)} 
            className="w-full flex items-center justify-center gap-2 px-4 py-2 font-semibold text-(--prim-color) bg-(--prim-light) rounded-full text-md hover:bg-(--prim-color) hover:text-white cursor-pointer transition-all duration-300"
          >
            Add <ShoppingCart size={18} />
          </button>
        </div>

        {/* Sold Progress */}
        <div className="w-full bg-pink-100 rounded-full h-2.5 mb-1 mt-4">
          <div 
            className="bg-(--prim-color) h-2.5 rounded-full transition-all duration-1000" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>Sold: {product.sold?.split('/')[0]}</span>
          <span>Stock: {product.sold?.split('/')[1]}</span>
        </div>
      </div>
    </div>
  );
};

// --------------------------
function Products({ data }: { data: any[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-64 flex flex-col items-center justify-center text-gray-400 bg-red-300/30 rounded-xl border border-dashed border-pink-200">
        <Search size={48} className="mb-4 text-(--prim-color)" />
        <p>No products found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {data.map((item, index) => (
        <ProductCard key={`${item.Id}-${index}`} product={item} />
      ))}
    </div>
  );
}

// main
export default function ShopPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sortBy, setSortBy] = useState('Newest');

  const filteredProducts = useMemo(() => {
    switch (activeTab) {
      case 'Arrivals': return Arrivals;
      case 'Best Deals': return BestDeals;
      case 'Best Sales': return BestSales;
      case 'Hot Deals': return HotDeals;
      case 'Top Selling': return TopSelling;
      default: return ALL_PRODUCTS;
    }
  }, [activeTab]);

  const tabs = ['All', 'Arrivals', 'Best Deals', 'Best Sales', 'Hot Deals', 'Top Selling'];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <div className="container mx-auto px-4 py-12">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="flex flex-wrap justify-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab 
                    ? 'bg-(--prim-color) text-white shadow-lg shadow-red-200 transform scale-105' 
                    : 'bg-white text-gray-500 border border-gray-200 hover:border-(--prim-color) hover:text-(--prim-color)'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <div className="relative group">
               <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:text-(--prim-color) hover:border-(--prim-color) transition-colors">
                <Filter size={16} />
                <span>Filter</span>
              </button>
            </div>
            <div className="relative">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:text-(--prim-color) hover:border-(--prim-color) transition-colors">
                <span>Sort by: {sortBy}</span>
                <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>
        <div className="min-h-[400px]">
          <Products data={filteredProducts} />
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-3 bg-white border-2 border-(--prim-color) text-(--prim-color) font-bold rounded-full hover:bg-(--prim-color) hover:text-white transition-all duration-300 shadow-md hover:shadow-lg">
            Load More Products
          </button>
        </div>

      </div>
    </div>
  );
}