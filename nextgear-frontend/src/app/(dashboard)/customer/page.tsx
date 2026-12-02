import Link from "next/link";
import {
    Bookmark,
    BriefcaseBusiness,
    CheckCircle2,
    Search,
    User,
    Wallet,
} from "lucide-react";

import { getBookingsByUserId } from "@/lib/api/bookings";
import { getEquipmentById } from "@/lib/api/equipments";
import { getMyFavorites } from "@/lib/api/favorites";
import { getSession } from "@/lib/core/server";
import type { BookingType } from "@/lib/types/bookingType";
import type { EquipmentType } from "@/lib/types/equipmentType";
import type { FavoriteType } from "@/lib/types/favoriteType";
import {
    formatCurrency,
    formatDate,
    HeroAction,
    OverviewHero,
    Panel,
    PanelAction,
    PanelEmptyState,
    QuickActions,
    StatCard,
    StatusPill,
} from "../_components/dashboard-overview";

const PAID_STATUSES = new Set(["paid", "confirmed", "completed", "active"]);

const CustomerPage = async () => {
    const [session, bookingsResponse, favoritesResponse] = await Promise.all([
        getSession(),
        getBookingsByUserId(),
        getMyFavorites(),
    ]);

    const bookings = (bookingsResponse ?? []) as BookingType[];
    const favorites = (favoritesResponse ?? []) as FavoriteType[];
    const firstName = session?.user.name?.trim().split(/\s+/)[0] || "there";

    const activeRentals = bookings.filter((booking) =>
        ["active", "confirmed", "paid"].includes((booking.status || "").toLowerCase())
    ).length;

    const totalSpent = bookings
        .filter((booking) =>
            PAID_STATUSES.has((booking.payment_status || "").toLowerCase())
        )
        .reduce((sum, booking) => sum + (Number(booking.paid_amount) || 0), 0);

    const recentBookings = [...bookings]
        .sort((a, b) => {
            const dateA = new Date(a.payment_date || a.metadata?.startDate || 0).getTime();
            const dateB = new Date(b.payment_date || b.metadata?.startDate || 0).getTime();
            return dateB - dateA;
        })
        .slice(0, 3);

    const recentRentals = await Promise.all(
        recentBookings.map(async (booking) => {
            try {
                const equipment = (await getEquipmentById(
                    booking.metadata.equipmentId
                )) as EquipmentType;

                return { booking, equipment };
            } catch {
                return { booking, equipment: null as EquipmentType | null };
            }
        })
    );

    return (
        <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            <OverviewHero
                badge="Customer dashboard"
                title={`Welcome back, ${firstName}`}
                description="A quick look at your rentals, saved gear, and what you can do next."
            >
                <HeroAction href="/browse-equipments">
                    <Search className="size-4" aria-hidden="true" />
                    Browse equipment
                </HeroAction>
                <HeroAction href="/customer/myRentals" variant="secondary">
                    <BriefcaseBusiness className="size-4" aria-hidden="true" />
                    My rentals
                </HeroAction>
            </OverviewHero>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
                <StatCard
                    icon={BriefcaseBusiness}
                    label="Total rentals"
                    value={bookings.length}
                    hint="All-time bookings"
                    tone="orange"
                />
                <StatCard
                    icon={CheckCircle2}
                    label="Active rentals"
                    value={activeRentals}
                    hint="Confirmed or in progress"
                    tone="emerald"
                />
                <StatCard
                    icon={Bookmark}
                    label="Saved favorites"
                    value={favorites.length}
                    hint="Ready to book"
                    tone="violet"
                />
                <StatCard
                    icon={Wallet}
                    label="Total spent"
                    value={formatCurrency(totalSpent)}
                    hint="Paid rentals"
                    tone="amber"
                />
            </div>

            <div className="mt-4 grid gap-4 sm:mt-6 lg:grid-cols-[1.15fr_0.85fr]">
                <QuickActions
                    actions={[
                        {
                            href: "/browse-equipments",
                            title: "Browse equipment",
                            description: "Find gear for your next project",
                            icon: Search,
                        },
                        {
                            href: "/customer/myRentals",
                            title: "My rentals",
                            description: "Track dates, payments and status",
                            icon: BriefcaseBusiness,
                        },
                        {
                            href: "/customer/favorites",
                            title: "Favorites",
                            description: "Your saved equipment, ready to book",
                            icon: Bookmark,
                        },
                        {
                            href: "/profile",
                            title: "Profile",
                            description: "Keep your contact details up to date",
                            icon: User,
                        },
                    ]}
                />

                <Panel
                    title="Recent rentals"
                    description="Your latest bookings at a glance."
                    action={<PanelAction href="/customer/myRentals">View all</PanelAction>}
                >
                    {recentRentals.length === 0 ? (
                        <PanelEmptyState
                            icon={BriefcaseBusiness}
                            title="No rentals yet"
                            description="Browse the marketplace and book your first piece of gear."
                        >
                            <Link
                                href="/browse-equipments"
                                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-linear-to-r from-orange-600 to-amber-500 px-3 text-[11px] font-bold text-white shadow-sm transition-colors hover:from-orange-500 hover:to-amber-400"
                            >
                                <Search className="size-3.5" aria-hidden="true" />
                                Browse equipment
                            </Link>
                        </PanelEmptyState>
                    ) : (
                        <ul className="space-y-1">
                            {recentRentals.map(({ booking, equipment }) => (
                                <li key={booking._id}>
                                    <Link
                                        href={
                                            equipment
                                                ? `/browse-equipments/${equipment._id}`
                                                : "/customer/myRentals"
                                        }
                                        className="group -mx-2 flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-stone-50"
                                    >
                                        <span
                                            className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-stone-100 bg-cover bg-center text-stone-400 ring-1 ring-stone-200"
                                            style={
                                                equipment?.image
                                                    ? { backgroundImage: `url(${equipment.image})` }
                                                    : undefined
                                            }
                                        >
                                            {!equipment?.image && (
                                                <BriefcaseBusiness className="size-4" aria-hidden="true" />
                                            )}
                                        </span>

                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-xs font-bold text-slate-900 group-hover:text-orange-700">
                                                {equipment?.name || "Rental booking"}
                                            </span>
                                            <span className="mt-0.5 block truncate text-[10px] text-stone-500">
                                                {formatDate(booking.metadata.startDate)} –{" "}
                                                {formatDate(booking.metadata.endDate)}
                                            </span>
                                        </span>

                                        <span className="flex shrink-0 flex-col items-end gap-1">
                                            <span className="text-xs font-bold text-slate-900">
                                                {formatCurrency(booking.paid_amount)}
                                            </span>
                                            <StatusPill
                                                status={booking.status || booking.payment_status}
                                            />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </Panel>
            </div>
        </div>
    );
};

export default CustomerPage;
