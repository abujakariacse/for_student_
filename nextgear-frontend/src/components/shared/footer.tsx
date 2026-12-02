

import Link from "next/link";
import { Cog, CreditCard, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const categoryLink = (category: string) =>
    `/browse-equipments?category=${encodeURIComponent(category)}`;

const linkGroups = [
    {
        title: "Marketplace",
        links: [
            { label: "Browse all equipment", href: "/browse-equipments" },
            { label: "Cameras & Photography", href: categoryLink("Cameras & Photography") },
            { label: "Audio & Sound", href: categoryLink("Audio & Sound") },
            { label: "Lighting & Studio", href: categoryLink("Lighting & Studio") },
            { label: "Drones & Aerial", href: categoryLink("Drones & Aerial") },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "Home", href: "/" },
            { label: "Become an owner", href: "/sign-up" },
            { label: "Sign in", href: "/sign-in" },
            { label: "Create an account", href: "/sign-up" },
            { label: "My rentals", href: "/customer/myRentals" },
        ],
    },
    {
        title: "Support",
        links: [
            { label: "Contact support", href: "farhanakbor02.com" },
            { label: "Help center", href: "farhanakbor02.com" },
            { label: "Safety & trust", href: "farhanakbor02.com" },
            { label: "Rental terms", href: "farhanakbor02.com" },
            { label: "Secure payments", href: "https://stripe.com" },
        ],
    },
];


const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden border-t border-orange-500/20 bg-linear-to-b from-[#241c16] via-[#1e1814] to-[#17120f] text-stone-300">
            {/* Decorative background */}
            <div
                className="pointer-events-none absolute -top-32 left-1/4 size-96 rounded-full bg-orange-500/15 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-amber-400/10 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[28px_28px] mask-[linear-gradient(to_bottom,black,transparent_75%)]"
                aria-hidden="true"
            />

            <div className="relative mx-auto w-[92%] max-w-7xl">

                {/* Main footer */}
                <div className="grid gap-10 pt-16 pb-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-8 lg:pb-10 lg:pt-24">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="group inline-flex items-center gap-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-orange-500 via-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/25 transition-transform duration-500 group-hover:rotate-12">
                                <Cog className="size-5" aria-hidden="true" />
                            </span>

                            <span className="flex flex-col">
                                <span className="text-lg leading-none font-extrabold tracking-[0.14em] text-white">
                                    Next
                                    <span className="bg-linear-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                                        Gear
                                    </span>
                                </span>
                                <span className="mt-1.5 text-[9px] font-semibold tracking-[0.18em] text-stone-400 uppercase">
                                    Equipment Marketplace
                                </span>
                            </span>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone-300">
                            Rent cameras, tools, drones, and more from verified owners
                            near you. All the gear you need, without the cost of owning it.
                        </p>

                        <ul className="mt-6 space-y-3 text-xs">
                            <li>
                                <a
                                    href="mailto:hello@nextgear.com"
                                    className="inline-flex items-center gap-2.5 text-stone-300 transition-colors hover:text-orange-400"
                                >
                                    <Mail className="size-4 shrink-0 text-orange-400" aria-hidden="true" />
                                    farhanakbor02@gmail.com
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+8801727882930"
                                    className="inline-flex items-center gap-2.5 text-stone-300 transition-colors hover:text-orange-400"
                                >
                                    <Phone className="size-4 shrink-0 text-orange-400" aria-hidden="true" />
                                    +880 1700 000 000
                                </a>
                            </li>
                            <li className="inline-flex items-center gap-2.5">
                                <MapPin className="size-4 shrink-0 text-orange-400" aria-hidden="true" />
                                Dhaka, Bangladesh
                            </li>
                        </ul>

                        {/* Social Links */}
                        <div className="mt-6 flex items-center gap-3">
                            {[
                                { icon: FaFacebookF, href: "https://www.facebook.com/farhanakborkhan.khan/", label: "Facebook" },
                                { icon: FaInstagram, href: "#", label: "Instagram" },
                                { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/farhan-akbor-khan-589735336/", label: "LinkedIn" },
                            ].map(({ icon: Icon, href, label }) => (
                                <Link
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-stone-300 shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-orange-500 hover:bg-linear-to-br hover:from-orange-500 hover:to-amber-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/25"
                                >
                                    <Icon className="size-4" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {linkGroups.map(({ title, links }) => (
                        <nav key={title} aria-label={title}>
                            <h3 className="text-xs font-bold tracking-[0.14em] text-white uppercase">
                                {title}
                            </h3>

                            <ul className="mt-4 space-y-2.5">
                                {links.map(({ label, href }) => (
                                    <li key={label}>
                                        <Link
                                            href={href}
                                            className="group inline-flex items-center gap-1.5 text-xs text-stone-300 transition-colors hover:text-orange-400"
                                        >
                                            <span
                                                className="h-px w-0 bg-orange-500 transition-all duration-300 group-hover:w-2.5"
                                                aria-hidden="true"
                                            />
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-[11px] sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-stone-400">
                        © {year} NextGear. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <Link
                            href="/"
                            className="text-stone-300 transition-colors hover:text-orange-400"
                        >
                            Privacy
                        </Link>
                        <Link
                            href="/"
                            className="text-stone-300 transition-colors hover:text-orange-400"
                        >
                            Terms
                        </Link>
                        <Link
                            href="/"
                            className="text-stone-300 transition-colors hover:text-orange-400"
                        >
                            Cookies
                        </Link>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-stone-400">
                        <ShieldCheck className="size-3.5 text-emerald-400" aria-hidden="true" />
                        Secure payments by Stripe
                        <CreditCard className="size-3.5" aria-hidden="true" />
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
