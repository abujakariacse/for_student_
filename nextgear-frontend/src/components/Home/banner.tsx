

import Image from "next/image";
import Link from "next/link";
import {ArrowRight,BadgeCheck,CalendarClock,ShieldCheck,Sparkles} from "lucide-react";
import bannerPic from "@/assests/banner_img.jpg"

const perks = [
    { icon: ShieldCheck, label: "Verified owners" },
    { icon: CalendarClock, label: "Flexible terms" },
    { icon: BadgeCheck, label: "Secure checkout" },
];

const Banner = () => {
    return (
        <section className="relative overflow-hidden bg-linear-to-b from-orange-50 via-stone-50 to-white">
            {/* Soft background accents */}
            <div
                className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-orange-200/40 blur-3xl sm:size-96"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full bg-amber-200/30 blur-3xl sm:size-96"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(120,113,108,0.18)_1px,transparent_1px)] bg-size-[24px_24px] mask-[linear-gradient(to_bottom,black,transparent_85%)]"
                aria-hidden="true"
            />

            <div className="relative mx-auto grid w-[92%] max-w-7xl items-center gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
                {/* Copy */}
                <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both motion-reduce:animate-none">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white/80 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase shadow-sm backdrop-blur sm:text-[11px]">
                        <Sparkles className="size-3.5 text-orange-500" aria-hidden="true" />
                        Equipment rental, simplified
                    </span>

                    <h1 className="mt-5 text-3xl leading-[1.08] font-extrabold tracking-tight text-stone-900 sm:text-4xl md:text-5xl lg:text-[3.4rem]">
                        Great projects start with the{" "}
                        <span className="bg-linear-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                            right gear.
                        </span>
                    </h1>

                    <p className="mt-5 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
                        Rent cameras, tools, drones, and more from trusted owners
                        near you. Flexible daily, weekly, or monthly rates — all the
                        equipment you need, without the cost of owning it.
                    </p>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Link
                            href="/browse-equipments"
                            className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-orange-600 to-amber-500 px-6 sm:text-sm font-bold text-white shadow-lg shadow-orange-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-600/30 active:translate-y-0 text-xs"
                        >
                            Browse equipment
                            <ArrowRight
                                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                                aria-hidden="true"
                            />
                        </Link>

                        <Link
                            href="/sign-up"
                            className="inline-flex h-12 items-center justify-center rounded-xl border border-stone-200 bg-white/80 px-6 sm:text-sm font-bold text-stone-800 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200 hover:bg-white hover:text-orange-700 text-xs"
                        >
                            List your gear
                        </Link>
                    </div>

                    <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                        {perks.map(({ icon: Icon, label }) => (
                            <li
                                key={label}
                                className="flex items-center gap-2 text-xs font-semibold text-stone-500"
                            >
                                <span className="grid size-6 place-items-center rounded-lg bg-orange-100/80 text-orange-600">
                                    <Icon className="size-3.5" aria-hidden="true" />
                                </span>
                                {label}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Image */}
                <div className="relative animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both motion-reduce:animate-none">
                    <div
                        className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-linear-to-tr from-orange-200/50 via-transparent to-amber-200/40 blur-xl"
                        aria-hidden="true"
                    />

                    <div className="group relative aspect-4/3 overflow-hidden rounded-3xl border border-white/70 bg-stone-200 shadow-[0_30px_70px_-30px_rgba(28,25,23,0.45)]">
                        <Image
                            src={bannerPic}
                            alt="A set of hand tools resting on a wooden workbench"
                            fill
                            preload
                            sizes="(max-width: 1024px) 92vw, 46vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-stone-950/60 via-stone-950/5 to-transparent" />

                        {/* Shine sweep on hover */}
                        <div
                            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-white/15 opacity-0 transition-transform duration-1000 group-hover:translate-x-[320%] group-hover:opacity-100"
                            aria-hidden="true"
                        />

                        <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[9px] font-bold text-stone-700 shadow-sm backdrop-blur sm:text-[11px]">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                            </span>
                            Available near you
                        </span>

                        <div className="absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 p-3 shadow-lg backdrop-blur sm:p-4">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-orange-500 to-amber-400 text-white shadow-md shadow-orange-500/30">
                                <ShieldCheck className="size-5" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-xs font-bold text-stone-900 sm:text-sm">
                                    Trusted owners, quality gear
                                </p>
                                <p className="truncate text-[10px] text-stone-500 sm:text-xs">
                                    Verified listings · Secure checkout · Real reviews
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
