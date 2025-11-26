"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type NavLink = {
    label: string;
    href: string;
    dropdown?: { label: string; href: string }[];
};

const navLinks: NavLink[] = [
    { label: "home", href: "/" },
    {
        label: "Shop",
        href: "/UI-Components/Shop",
        dropdown: [
            { label: "Shop", href: "/UI-Components/Shop" },
        ],
    },
    {
        label: "Pages",
        href: "#",
        dropdown: [
            { label: "Cart", href: "/UI-Components/Pages/cart" },
            { label: "Wishlist", href: "/UI-Components/Pages/wishlist" },
            { label: "Checkout", href: "/UI-Components/Pages/checkout" },
            { label: "Account", href: "/" },
        ],
    },
    {
        label: "Blog",
        href: "#",
        dropdown: [
            { label: "Blog", href: "/" },
            { label: "Blog Details", href: "/" },
        ],
    },
    { label: "Contact Us", href: "/" },
];

const ButtomNav = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState<Record<string, boolean>>({});
    const [isFixed, setIsFixed] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsFixed(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleDropdown = (label: string) => {
        setDropdownOpen((prev) => ({ ...prev, [label]: !prev[label] }));
    };

    return (
        <>
            {/* TOP NAV */}
            <div
                className={` w-full bg-white shadow-sm transition-all duration-500 ${
                    isFixed ? "fixed top-0 left-0 z-9999" : ""
                }`}
            >
                <div className="flex items-center justify-between px-[8%] lg:px-[12%] text-gray-700 py-4">

                    

                    {/* DESKTOP MENU */}
                    <nav className="hidden lg:flex space-x-6 lg:mx-auto">
                        {navLinks.map((link) =>
                            link.dropdown ? (
                                <div key={link.label} className="relative group">
                                    <Link href={link.href} className="flex items-center gap-1">
                                        {link.label} <i className="ri-arrow-down-s-line"></i>
                                    </Link>

                                    <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-xl p-2 border border-gray-100 rounded-lg min-w-[150px] z-100">
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.label}
                                                href={item.href}
                                                className="block px-4 py-2 rounded-md hover:bg-(--prim-light)"
                                            >
                                                {item.label}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <Link key={link.label} href={link.href}>
                                    {link.label}
                                </Link>
                            )
                        )}
                    </nav>

                    {/* MOBILE MENU BUTTON */}
                    <button
                        className="lg:hidden text-3xl"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <i className="ri-close-line"></i> : <i className="ri-menu-line"></i>}
                    </button>
                </div>
            </div>

            {/* MOBILE MENU */}
            {mobileMenuOpen && (
                <div className="lg:hidden w-full bg-white shadow-xl p-5 space-y-3 z-9998">
                    {navLinks.map((link) =>
                        link.dropdown ? (
                            <div key={link.label} className="border-b pb-3">
                                {/* Parent link */}
                                <button
                                    onClick={() => toggleDropdown(link.label)}
                                    className="flex w-full justify-between items-center text-lg font-semibold"
                                >
                                    {link.label}
                                    <i
                                        className={`ri-arrow-down-s-line transition-transform ${
                                            dropdownOpen[link.label] ? "rotate-180" : ""
                                        }`}
                                    ></i>
                                </button>

                                {/* Dropdown content mobile */}
                                {dropdownOpen[link.label] && (
                                    <div className="pl-4 pt-2 space-y-2">
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.label}
                                                href={item.href}
                                                className="block text-gray-700 hover:text-blue-600"
                                            >
                                                {item.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="block text-lg font-semibold border-b pb-2"
                            >
                                {link.label}
                            </Link>
                        )
                    )}
                </div>
            )}
        </>
    );
};

export default ButtomNav;
