

import { CalendarCheck2, PackageCheck, Search, Sparkles } from "lucide-react";

const steps = [
    {
        icon: Search,
        title: "Find your gear",
        description:
            "Browse categories or search by name, location, and price to find exactly what your project needs.",
        detail: "Compare owners, condition, and daily rates.",
    },
    {
        icon: CalendarCheck2,
        title: "Book your dates",
        description:
            "Choose a daily, weekly, or monthly rental and check out securely in a few clicks.",
        detail: "Flexible terms with protected payments.",
    },
    {
        icon: PackageCheck,
        title: "Pick up & go",
        description:
            "Meet the owner, collect your equipment, and get to work. Return it when you're done.",
        detail: "Clear handover details and rental terms.",
    },
];

const HowItWorks = () => {
    return (
        <section className="relative overflow-hidden bg-linear-to-b from-white via-orange-50/60 to-white py-14 sm:py-16 lg:py-24">
            <div
                className="pointer-events-none absolute -top-24 -left-20 size-72 rounded-full bg-orange-200/30 blur-3xl sm:size-96"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -right-20 -bottom-28 size-72 rounded-full bg-amber-200/30 blur-3xl sm:size-96"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(120,113,108,0.16)_1px,transparent_1px)] bg-size-[24px_24px] mask-[linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]"
                aria-hidden="true"
            />

            <div className="relative mx-auto w-[92%] max-w-7xl">
                {/* Heading */}
                <div className="mx-auto max-w-4xl text-center animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both motion-reduce:animate-none">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase shadow-sm sm:text-[11px]">
                        <Sparkles className="size-3.5 text-orange-500" aria-hidden="true" />
                        How it works
                    </span>

                    <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl md:text-4xl">
                        From browsing to building in{" "}
                        <span className="bg-linear-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                            three easy steps.
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
                        No paperwork, no hidden fees — just the gear you need, when you
                        need it.
                    </p>
                </div>

                {/* Steps */}
                <div className="relative mt-10 sm:mt-14">
                    <div
                        className="pointer-events-none absolute top-7 right-[16.66%] left-[16.66%] hidden border-t-2 border-dashed border-orange-200 lg:block"
                        aria-hidden="true"
                    />

                    <ol className="grid gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-8">
                        {steps.map(({ icon: Icon, title, description, detail }, index) => (
                            <li
                                key={title}
                                style={{ animationDelay: `${index * 90}ms` }}
                                className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both motion-reduce:animate-none"
                            >
                                <article className="group relative flex h-full gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-900/5 lg:flex-col lg:items-center lg:gap-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:text-center lg:shadow-none lg:hover:translate-y-0 lg:hover:shadow-none">
                                    <div className="relative z-10 shrink-0">
                                        <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/25 transition-transform duration-300 group-hover:scale-105">
                                            <Icon className="size-6" aria-hidden="true" />
                                        </span>

                                        <span className="absolute -right-1.5 -bottom-1.5 grid size-6 place-items-center rounded-full bg-white text-[10px] font-extrabold text-orange-600 shadow-sm ring-2 ring-orange-100">
                                            {index + 1}
                                        </span>
                                    </div>

                                    <div className="min-w-0 lg:mt-5">
                                        <p className="text-[10px] font-bold tracking-[0.16em] text-orange-600 uppercase">
                                            Step {index + 1}
                                        </p>
                                        <h3 className="mt-1.5 text-base font-bold text-stone-900 sm:text-lg">
                                            {title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-stone-500">
                                            {description}
                                        </p>
                                        <p className="mt-3 inline-flex rounded-full bg-stone-100 px-2.5 py-1 text-[10px] font-semibold text-stone-500 lg:bg-white lg:ring-1 lg:ring-stone-200/70">
                                            {detail}
                                        </p>
                                    </div>
                                </article>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
