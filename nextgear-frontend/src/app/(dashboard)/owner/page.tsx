

import {CheckCircle2,ClipboardList,Clock3,Package,PlusCircle,User,Wallet,} from "lucide-react";
import { getSession } from "@/lib/core/server";
import {HeroAction,OverviewHero,QuickActions,StatCard,} from "../_components/dashboard-overview";
import { getOwnerDashboardInfo } from "@/lib/api/dashboard";


const OwnerPage = async () => {
    const session = await getSession();
    const ownerInfo = await getOwnerDashboardInfo();
    console.log("ownerInfo", ownerInfo);

    return (
        <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            <OverviewHero
                badge="Owner dashboard"
                title={`Welcome back, ${session?.user.name}`}
                description="Manage your listings, keep track of approvals, and see how your gear is performing."
            >
                <HeroAction href="/owner/addEquipment">
                    <PlusCircle className="size-4" aria-hidden="true" />
                    Add equipment
                </HeroAction>
                <HeroAction href="/owner/myEquipment" variant="secondary">
                    <Package className="size-4" aria-hidden="true" />
                    My equipment
                </HeroAction>
            </OverviewHero>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
                <StatCard
                    icon={Package}
                    label="Total listings"
                    value={ownerInfo.totalEquipments}
                    hint={`${ownerInfo.approvedEquipments} approved`}
                    tone="orange"
                />
                <StatCard
                    icon={CheckCircle2}
                    label="Approved"
                    value={ownerInfo.approvedEquipments}
                    hint="Live on marketplace"
                    tone="emerald"
                />
                <StatCard
                    icon={Clock3}
                    label="Pending review"
                    value={ownerInfo.pendingEquipments}
                    hint="Awaiting approval"
                    tone="amber"
                />
                <StatCard
                    icon={Wallet}
                    label="Rental revenue"
                    value={`$${ownerInfo.totalEarnings}`}
                    hint={`${ownerInfo.totalBookings} bookings`}
                    tone="sky"
                />
            </div>

            <div className="mt-4 grid gap-4 sm:mt-6 lg:grid-cols-[1.15fr_0.85fr]">
                <QuickActions
                    actions={[
                        {
                            href: "/owner/addEquipment",
                            title: "Add equipment",
                            description: "List a new item for rent",
                            icon: PlusCircle,
                        },
                        {
                            href: "/owner/myEquipment",
                            title: "My equipment",
                            description: "Manage listings and availability",
                            icon: Package,
                        },
                        {
                            href: "/owner/myEquipmentRental",
                            title: "Equipment rentals",
                            description: "See who booked your gear",
                            icon: ClipboardList,
                        },
                        {
                            href: "/profile",
                            title: "Profile",
                            description: "Update your owner details",
                            icon: User,
                        },
                    ]}
                />

               
            </div>
        </div>
    );
};

export default OwnerPage;
