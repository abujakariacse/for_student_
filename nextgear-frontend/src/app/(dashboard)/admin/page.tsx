

import {ClipboardList, Package, Search,ShieldCheck,Users,Wallet,} from "lucide-react";
import { getSession } from "@/lib/core/server";
import {HeroAction,OverviewHero,QuickActions,StatCard} from "../_components/dashboard-overview";
import { getAdminDashboardInfo } from "@/lib/api/dashboard";


const AdminPage = async () => {
    const session = await getSession();
    const adminInfo = await getAdminDashboardInfo();

    return (
        <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            <OverviewHero
                badge="Admin dashboard"
                title={`Welcome back, ${session?.user.name}`}
                description="A simple snapshot of the people, gear, and rental activity across the platform."
            >
                <HeroAction href="/admin/allEquipments">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                    Review equipment
                </HeroAction>
                <HeroAction href="/admin/allUsers" variant="secondary">
                    <Users className="size-4" aria-hidden="true" />
                    All users
                </HeroAction>
            </OverviewHero>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
                <StatCard
                    icon={Users}
                    label="Total users"
                    value={adminInfo.totalUsers}
                    hint={`${adminInfo.totalOwners} owners · ${adminInfo.totalCustomers} customers`}
                    tone="orange"
                />
                <StatCard
                    icon={Package}
                    label="Equipment"
                    value={adminInfo.totalEquipments}
                    hint={`${adminInfo.pendingEquipments} awaiting review`}
                    tone="emerald"
                />
                <StatCard
                    icon={ClipboardList}
                    label="Total rentals"
                    value={adminInfo.totalBookings}
                    hint={`${adminInfo.totalBookings} paid`}
                    tone="sky"
                />
                <StatCard
                    icon={Wallet}
                    label="Platform revenue"
                    value={`$${adminInfo.totalEarnings}`}
                    hint="Paid bookings"
                    tone="amber"
                />
            </div>

            <div className="mt-4 grid gap-4 sm:mt-6 lg:grid-cols-[1.15fr_0.85fr]">
                <QuickActions
                    actions={[
                        {
                            href: "/admin/allUsers",
                            title: "All users",
                            description: "Review accounts and change roles",
                            icon: Users,
                        },
                        {
                            href: "/admin/allEquipments",
                            title: "All equipment",
                            description: "Approve, edit or remove listings",
                            icon: Package,
                        },
                        {
                            href: "/admin/allRentals",
                            title: "All rentals",
                            description: "Monitor bookings and payments",
                            icon: ClipboardList,
                        },
                        {
                            href: "/browse-equipments",
                            title: "Marketplace",
                            description: "See the site as a customer",
                            icon: Search,
                        },
                    ]}
                />

            </div>
        </div>
    );
};

export default AdminPage;
