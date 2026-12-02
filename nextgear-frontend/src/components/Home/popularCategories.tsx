
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, AudioLines, Camera, Laptop, Lightbulb, PartyPopper, Plane, Sparkles } from "lucide-react";

import camerasImg from "@/assests/categories/cameras.jpg";
import audioImg from "@/assests/categories/audio.jpg";
import lightingImg from "@/assests/categories/lighting.jpg";
import dronesImg from "@/assests/categories/drones.jpg";
import computersImg from "@/assests/categories/computers.jpg";
import eventsImg from "@/assests/categories/events.jpg";

const categories = [
    {
        name: "Cameras & Photography",
        tagline: "Bodies, lenses & more",
        count: "48 listings",
        icon: Camera,
        image: camerasImg,
    },
    {
        name: "Audio & Sound",
        tagline: "Mics, mixers & speakers",
        count: "36 listings",
        icon: AudioLines,
        image: audioImg,
    },
    {
        name: "Lighting & Studio",
        tagline: "Strobes, softboxes & LEDs",
        count: "29 listings",
        icon: Lightbulb,
        image: lightingImg,
    },
    {
        name: "Drones & Aerial",
        tagline: "Drones & flight gear",
        count: "21 listings",
        icon: Plane,
        image: dronesImg,
    },
    {
        name: "Computers & Tablets",
        tagline: "Laptops, tablets & monitors",
        count: "33 listings",
        icon: Laptop,
        image: computersImg,
    },
    {
        name: "Events & Party",
        tagline: "Party & event essentials",
        count: "25 listings",
        icon: PartyPopper,
        image: eventsImg,
    },
];

const PopularCategories = () => {
    return (
        <section className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-24">
            <div
                className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-orange-100/60 blur-3xl sm:size-96"
                aria-hidden="true"
            />

            <div className="relative mx-auto w-[92%] max-w-7xl">
                {/* Heading */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both motion-reduce:animate-none">
                        <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase shadow-sm sm:text-[11px]">
                            <Sparkles className="size-3.5 text-orange-500" aria-hidden="true" />
                            Popular categories
                        </span>

                        <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl md:text-4xl">
                            Find gear for{" "}
                            <span className="bg-linear-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                                every kind of project.
                            </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
                            From camera kits to party setups — browse the categories
                            renters book the most.
                        </p>
                    </div>

                    <Link
                        href="/browse-equipments"
                        className="group inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-xs font-bold text-stone-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200 hover:text-orange-700"
                    >
                        View all categories
                        <ArrowRight
                            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                            aria-hidden="true"
                        />
                    </Link>
                </div>

                {/* Category cards */}
                <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:gap-5">
                    {categories.map(({ name, tagline, count, icon: Icon, image }, index) => (
                        <Link
                            key={name}
                            href={`/browse-equipments?category=${encodeURIComponent(name)}`}
                            style={{ animationDelay: `${index * 70}ms` }}
                            className="group animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both motion-reduce:animate-none"
                        >
                            <article className="relative aspect-square overflow-hidden rounded-2xl border border-stone-200 bg-stone-900 shadow-sm transition-all duration-300 sm:aspect-4/3 lg:aspect-16/10 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-900/10">
                                <Image
                                    src={image}
                                    alt={name}
                                    fill
                                    sizes="(max-width: 640px) 46vw, 31vw"
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-stone-950/90 via-stone-950/25 to-stone-950/5" />

                                <span className="absolute top-3 left-3 grid size-8 place-items-center rounded-lg border border-white/25 bg-white/15 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white sm:size-9">
                                    <Icon className="size-4" aria-hidden="true" />
                                </span>

                                <ArrowUpRight
                                    className="absolute top-3.5 right-3.5 size-4 text-white/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                                    aria-hidden="true"
                                />

                                <div className="absolute inset-x-0 bottom-0 p-3.5">
                                    <h3 className="text-[13px] leading-snug font-bold text-white sm:text-sm">
                                        {name}
                                    </h3>
                                    <p className="mt-0.5 hidden text-[11px] text-white/70 sm:block">
                                        {tagline}
                                    </p>
                                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white/90 backdrop-blur-md">
                                        <span className="size-1 rounded-full bg-orange-400" aria-hidden="true" />
                                        {count}
                                    </p>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularCategories;
