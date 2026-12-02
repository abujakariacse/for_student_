

import { CalendarClock, CreditCard, ShieldCheck, Sparkles, Wallet } from "lucide-react";

const benefits = [
    {
        icon: Wallet,
        title: "Affordable rental prices",
        description:
            "Pay only for the time you need instead of the full price of buying. No hidden fees, ever.",
    },
    {
        icon: ShieldCheck,
        title: "Verified equipment owners",
        description:
            "Every owner is reviewed and every listing is checked before it goes live on the platform.",
    },
    {
        icon: CalendarClock,
        title: "Flexible rental periods",
        description:
            "Book by the day, week, or month, and extend your rental whenever your plans change.",
    },
    {
        icon: CreditCard,
        title: "Secure payments",
        description:
            "Check out with encrypted payments and protected transactions from start to finish.",
    },
];

const WhyChooseUs = () => {
    return (
        <section className="relative overflow-hidden bg-stone-50 py-14 sm:py-16 lg:py-24">
            <div
                className="pointer-events-none absolute -top-24 left-1/2 size-96 -translate-x-1/2 rounded-full bg-orange-100/50 blur-3xl"
                aria-hidden="true"
            />

            <div className="relative mx-auto w-[92%] max-w-7xl">
                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both motion-reduce:animate-none">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase shadow-sm sm:text-[11px]">
                        <Sparkles className="size-3.5 text-orange-500" aria-hidden="true" />
                        Why choose NextGear
                    </span>

                    <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl md:text-4xl">
                        A{" "}
                        <span className="bg-linear-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                            smarter way
                        </span>{" "}
                        to rent the gear you need.
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
                        Fair prices, trusted owners, and flexible terms — everything
                        is built to make renting safe and stress-free.
                    </p>
                </div>

                {/* Benefits */}
                <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
                    {benefits.map(({ icon: Icon, title, description }, index) => (
                        <div
                            key={title}
                            style={{ animationDelay: `${index * 90}ms` }}
                            className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both motion-reduce:animate-none"
                        >
                            <article className="group relative h-full overflow-hidden rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-900/5 sm:p-6">
                                <div
                                    className="pointer-events-none absolute -top-8 -right-8 size-24 rounded-full bg-orange-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                    aria-hidden="true"
                                />

                                <span className="relative grid size-11 place-items-center rounded-xl bg-linear-to-br from-orange-500 to-amber-400 text-white shadow-md shadow-orange-500/25 transition-transform duration-300 group-hover:scale-105">
                                    <Icon className="size-5" aria-hidden="true" />
                                </span>

                                <span
                                    className="absolute top-5 right-5 text-xs font-bold text-stone-300 transition-colors duration-300 group-hover:text-orange-300"
                                    aria-hidden="true"
                                >
                                    0{index + 1}
                                </span>

                                <h3 className="relative mt-5 text-base font-bold text-stone-900">
                                    {title}
                                </h3>
                                <p className="relative mt-2 text-sm leading-relaxed text-stone-500">
                                    {description}
                                </p>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
