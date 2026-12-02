

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { getEquipments } from "@/lib/api/equipments";
import { EquipmentType } from "@/lib/types/equipmentType";
import EquipmentCard from "../equipmentCard";



const FeaturedEquipment = async () => {
    const equipments: EquipmentType[] = await getEquipments(`limit=6`);

    return (
        <section className="relative overflow-hidden  bg-white py-14 sm:py-16 lg:py-24">
            <div
                className="pointer-events-none absolute -top-24 -left-20 size-72 rounded-full bg-amber-100/50 blur-3xl sm:size-96"
                aria-hidden="true"
            />

            <div className="relative mx-auto w-[92%] max-w-7xl">
                {/* Heading */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both motion-reduce:animate-none">
                        <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-orange-700 uppercase shadow-sm sm:text-[11px]">
                            <Sparkles className="size-3.5 text-orange-500" aria-hidden="true" />
                            Featured equipment
                        </span>

                        <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl md:text-4xl">
                            Gear renters are{" "}
                            <span className="bg-linear-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                                booking right now.
                            </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
                            A hand-picked look at the latest approved listings on NextGear.
                        </p>
                    </div>

                    <Link
                        href="/browse-equipments"
                        className="group inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-xs font-bold text-stone-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200 hover:text-orange-700"
                    >
                        Browse all equipment
                        <ArrowRight
                            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                            aria-hidden="true"
                        />
                    </Link>
                </div>

                {/* Equipment cards */}
                <div className="w-11/12 mx-auto mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 md:grid-cols-3 sm:gap-5 lg:gap-6">
                    {
                        equipments.map((equipment) => 
                            <EquipmentCard key={equipment._id} equipment={equipment}></EquipmentCard>
                        )
                    }

                </div>
            </div>
        </section>
    );
};

export default FeaturedEquipment;
