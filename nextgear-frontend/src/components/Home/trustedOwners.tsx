

import Link from "next/link";
import {ArrowRight,BadgeCheck,Check,ShieldCheck,Sparkles,Star,} from "lucide-react";

const trustPoints = [
    {
        title: "ID-verified owners",
        detail: "Government ID & equipment ownership checked before listing.",
    },
    {
        title: "Ratings after every rental",
        detail: "Transparent, two-way reviews from real local shoots.",
    },
    {
        title: "Protected payments",
        detail: "Escrow-backed payouts held safely until smooth handover.",
    },
];

const ownerStats = [
    { label: "Completed", value: "48", suffix: "rentals" },
    { label: "Rating", value: "4.9", icon: true },
    { label: "Response", value: "< 2h" },
];

const TrustedOwners = () => {
    return (
        <section className="relative overflow-hidden bg-stone-50/50 py-14 sm:py-16 lg:py-24">
            {/* Subtle architectural dot pattern */}
            <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(#d6d3d1_1px,transparent_1px)] [bg-size:24px_24px] opacity-45 mask-[radial-gradient(ellipse_75%_70%_at_50%_50%,#000_40%,transparent_100%)]"
                aria-hidden="true"
            />

            {/* Warm ambient lighting */}
            <div
                className="pointer-events-none absolute -top-32 right-0 h-112 w-md rounded-full bg-linear-to-br from-orange-200/35 via-amber-100/25 to-transparent blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-[24rem] rounded-full bg-linear-to-tr from-amber-200/25 via-orange-100/20 to-transparent blur-3xl"
                aria-hidden="true"
            />

            <div className="relative mx-auto grid w-[92%] max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
                {/* Left Column: Editorial Copy */}
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both motion-reduce:animate-none lg:col-span-6">
                    <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-orange-800 uppercase shadow-2xs backdrop-blur-xs">
                        <span className="size-1.5 rounded-full bg-orange-500" aria-hidden="true" />
                        Trusted Equipment Owners
                    </div>

                    <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                        Gear from people who{" "}
                        <span className="bg-linear-to-r from-orange-600 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                            actually use it.
                        </span>
                    </h2>

                    <p className="mt-4 max-w-lg text-base leading-relaxed text-stone-600 sm:text-[17px]">
                        Working photographers, producers, and makers who maintain
                        their kits to production standards—and hand them over ready
                        to shoot.
                    </p>

                    <ul className="mt-8 space-y-4">
                        {trustPoints.map(({ title, detail }) => (
                            <li key={title} className="flex items-start gap-3.5">
                                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-linear-to-br from-orange-500 to-amber-500 text-white shadow-xs shadow-orange-500/25">
                                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-sm font-bold text-stone-900">
                                        {title}
                                    </p>
                                    <p className="mt-0.5 text-xs leading-relaxed text-stone-500 sm:text-[13px]">
                                        {detail}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-9 flex flex-wrap items-center gap-3.5">
                        <Link
                            href="/sign-up"
                            className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-linear-to-b from-orange-500 to-orange-600 px-6 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_20px_-6px_rgba(234,88,12,0.45)] inset-shadow-2xs inset-shadow-white/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-orange-500 hover:to-amber-600 hover:shadow-[0_1px_2px_rgba(0,0,0,0.08),0_12px_24px_-6px_rgba(234,88,12,0.55)]"
                        >
                            Become an owner
                            <ArrowRight
                                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                                aria-hidden="true"
                            />
                        </Link>

                        <Link
                            href="/browse-equipments"
                            className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-stone-200/90 bg-white/90 px-5 text-sm font-semibold text-stone-700 shadow-2xs transition-all duration-300 hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900"
                        >
                            Browse equipment
                            <ArrowRight
                                className="size-4 text-stone-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-stone-700"
                                aria-hidden="true"
                            />
                        </Link>
                    </div>
                </div>

                {/* Right Column: Double-Bezel Spotlight Card */}
                <div className="relative animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150 fill-mode-both motion-reduce:animate-none lg:col-span-6">
                    {/* Ambient Backglow */}
                    <div
                        className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-linear-to-tr from-orange-300/35 via-amber-200/20 to-stone-200/30 blur-2xl"
                        aria-hidden="true"
                    />

                    {/* Outer Bezel Shell */}
                    <div className="relative rounded-[2rem] bg-stone-200/55 p-2 ring-1 ring-stone-300/60 backdrop-blur-md sm:p-2.5">
                        {/* Inner Elevated Card */}
                        <article className="relative overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(28,25,23,0.22)] ring-1 ring-stone-200/80 sm:p-8">
                            {/* Subtle top warm accent line */}
                            <div
                                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-orange-500 via-amber-400 to-orange-500"
                                aria-hidden="true"
                            />

                            {/* Header Row */}
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3.5">
                                    <div className="relative">
                                        <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-stone-900 via-stone-800 to-stone-900 text-sm font-bold tracking-wide text-amber-50 shadow-md ring-2 ring-orange-200/70">
                                            AR
                                        </span>
                                        <span
                                            className="absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full bg-white shadow-xs ring-1 ring-stone-100"
                                            title="ID Verified"
                                        >
                                            <BadgeCheck
                                                className="size-4 text-emerald-600"
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-base font-bold tracking-tight text-stone-900 sm:text-lg">
                                                Ayesha Rahman
                                            </h3>
                                        </div>
                                        <p className="mt-0.5 text-xs font-medium text-stone-500 sm:text-sm">
                                            Commercial Photographer · Dhaka
                                        </p>
                                    </div>
                                </div>

                                <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1 text-[11px] font-semibold text-emerald-800 sm:inline-flex">
                                    <ShieldCheck className="size-3.5 text-emerald-600" aria-hidden="true" />
                                    ID Verified
                                </span>
                            </div>

                            {/* Editorial Testimonial Block */}
                            <blockquote className="relative mt-6 rounded-2xl border border-stone-200/70 bg-stone-50/80 p-5">
                                <div className="flex gap-3.5">
                                    <span
                                        className="w-1 shrink-0 rounded-full bg-linear-to-b from-orange-500 to-amber-400"
                                        aria-hidden="true"
                                    />
                                    <div>
                                        <p className="text-sm leading-relaxed font-medium text-stone-700 sm:text-[15px]">
                                            &ldquo;I keep every lens calibrated and every camera
                                            body sensor-cleaned before handover. If a piece of kit
                                            isn&apos;t 100% shoot-ready, it doesn&apos;t leave my
                                            studio.&rdquo;
                                        </p>
                                        <footer className="mt-4 flex flex-wrap items-center justify-between gap-2">
                                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200/70 bg-orange-50/90 px-2.5 py-1 text-[11px] font-semibold text-orange-800">
                                                <Sparkles className="size-3 text-orange-500" aria-hidden="true" />
                                                Cameras &amp; Cinema Lenses
                                            </span>
                                            <span className="text-[11px] font-medium text-stone-400">
                                                Member since 2023
                                            </span>
                                        </footer>
                                    </div>
                                </div>
                            </blockquote>

                            {/* Metrics Strip */}
                            <dl className="mt-5 grid grid-cols-3 divide-x divide-stone-200/80 rounded-2xl border border-stone-200/70 bg-white py-3.5 shadow-2xs">
                                {ownerStats.map(({ label, value, suffix, icon }) => (
                                    <div key={label} className="px-3 text-center">
                                        <dt className="text-[10px] font-semibold tracking-[0.12em] text-stone-400 uppercase">
                                            {label}
                                        </dt>
                                        <dd className="mt-1 flex items-center justify-center gap-1 text-base font-extrabold tracking-tight text-stone-900 tabular-nums sm:text-lg">
                                            {value}
                                            {icon && (
                                                <Star
                                                    className="size-3.5 fill-amber-400 text-amber-400"
                                                    aria-hidden="true"
                                                />
                                            )}
                                            {suffix && (
                                                <span className="text-xs font-semibold text-stone-500">
                                                    {suffix}
                                                </span>
                                            )}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </article>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustedOwners;
