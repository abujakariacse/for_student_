

import { BadgeCheck, MessageSquareQuote, Quote, Star, StarHalf } from "lucide-react";

import {Carousel,CarouselContent,CarouselItem,CarouselNext,CarouselPrevious,} from "@/components/ui/carousel";

const reviews = [
    {
        name: "Ayesha Rahman",
        role: "Photographer",
        rating: 5,
        comment:
            "I rented a full camera kit for a weekend shoot. The gear was spotless, the owner was helpful, and pickup took five minutes.",
    },
    {
        name: "Daniel Brooks",
        role: "Event Producer",
        rating: 5,
        comment:
            "Booked lighting and sound equipment for a corporate event. Everything arrived on time and worked perfectly. Way cheaper than buying.",
    },
    {
        name: "Priya Sharma",
        role: "Filmmaker",
        rating: 4,
        comment:
            "Great selection and fair weekly rates. The booking process was smooth, and support answered my questions quickly.",
    },
    {
        name: "Marcus Lee",
        role: "Home Renovator",
        rating: 5,
        comment:
            "Needed a tile saw for two days. Found one nearby, paid a fraction of the retail price, and returned it without any hassle.",
    },
    {
        name: "Sofia Alvarez",
        role: "Drone Pilot",
        rating: 5,
        comment:
            "Listed my spare drone on NextGear and had my first booking within a week. Payments were secure and the whole process felt professional.",
    },
];

const CustomerReviews = () => {
    return (
        <section className="relative overflow-hidden bg-linear-to-b from-white via-orange-50/40 to-stone-50 py-14 sm:py-16 lg:py-20">
            <div
                className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-orange-200/40 blur-3xl sm:size-96"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -right-20 -bottom-32 size-80 rounded-full bg-amber-200/30 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(120,113,108,0.18)_1px,transparent_1px)] bg-size-[24px_24px] mask-[linear-gradient(to_bottom,black,transparent_85%)]"
                aria-hidden="true"
            />
            <Quote
                className="pointer-events-none absolute -right-10 -bottom-10 size-56 text-orange-500/10 sm:size-72"
                strokeWidth={1}
                aria-hidden="true"
            />

            <div className="relative mx-auto w-[92%] max-w-7xl">
                {/* Heading */}
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both motion-reduce:animate-none">
                        <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase shadow-sm sm:text-[11px]">
                            <MessageSquareQuote className="size-3.5" aria-hidden="true" />
                            Customer reviews
                        </span>

                        <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl md:text-4xl">
                            Trusted by renters and{" "}
                            <span className="bg-linear-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                                owners alike.
                            </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
                            Real stories from people who rent gear, list equipment, and
                            get things done with NextGear.
                        </p>
                    </div>

                    <div className="flex w-fit shrink-0 items-center gap-3 rounded-2xl border border-stone-200 bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
                        <span className="text-3xl font-extrabold tracking-tight text-stone-900">4.8</span>
                        <div>
                            <div
                                className="flex items-center gap-0.5"
                                role="img"
                                aria-label="4.8 out of 5 stars"
                            >
                                {[0, 1, 2, 3].map((star) => (
                                    <Star
                                        key={star}
                                        className="size-3.5 fill-amber-500 text-amber-500"
                                        aria-hidden="true"
                                    />
                                ))}
                                <StarHalf
                                    className="size-3.5 fill-amber-500 text-amber-500"
                                    aria-hidden="true"
                                />
                            </div>
                            <p className="mt-1 text-[11px] text-stone-500">
                                Average from verified reviews
                            </p>
                        </div>
                    </div>
                </div>

                {/* Carousel */}
                <Carousel opts={{ align: "start", loop: true }} className="mt-10 sm:mt-12">
                    <CarouselContent>
                        {reviews.map(({ name, role, rating, comment }) => (
                            <CarouselItem
                                key={name}
                                className="basis-full sm:basis-1/2 lg:basis-1/3"
                            >
                                <article className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-900/5 sm:p-6">
                                    <div className="flex items-start justify-between gap-3">
                                        <div
                                            className="flex items-center gap-0.5"
                                            role="img"
                                            aria-label={`${rating} out of 5 stars`}
                                        >
                                            {Array.from({ length: 5 }).map((_, star) => (
                                                <Star
                                                    key={star}
                                                    className={
                                                        star < rating
                                                            ? "size-4 fill-amber-500 text-amber-500"
                                                            : "size-4 text-stone-300"
                                                    }
                                                    aria-hidden="true"
                                                />
                                            ))}
                                        </div>

                                        <Quote
                                            className="size-7 shrink-0 text-stone-200"
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <p className="mt-4 flex-1 text-sm leading-relaxed text-stone-600">
                                        {comment}
                                    </p>

                                    <div className="mt-6 flex items-center gap-3 border-t border-stone-100 pt-5">
                                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-orange-500 to-amber-400 text-xs font-bold text-white shadow-md shadow-orange-500/20">
                                            {name
                                                .split(" ")
                                                .map((part) => part[0])
                                                .join("")}
                                        </span>

                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-bold text-stone-900">
                                                {name}
                                            </p>
                                            <p className="text-xs text-stone-500">{role}</p>
                                        </div>

                                        <BadgeCheck
                                            className="ml-auto size-4 shrink-0 text-orange-500"
                                            role="img"
                                            aria-label="Verified renter"
                                        />
                                    </div>
                                </article>
                            </CarouselItem>
                        ))}
                    </CarouselContent>

                    <div className="mt-6 flex items-center justify-between gap-4">
                        <p className="text-xs font-medium text-stone-500">
                            {reviews.length} verified reviews
                        </p>

                        <div className="flex items-center gap-2">
                            <CarouselPrevious className="static size-9 border-stone-200 bg-white text-stone-700 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600" />
                            <CarouselNext className="static size-9 border-stone-200 bg-white text-stone-700 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600" />
                        </div>
                    </div>
                </Carousel>
            </div>
        </section>
    );
};

export default CustomerReviews;
