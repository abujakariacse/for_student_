

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {Bookmark,BriefcaseBusiness,ClipboardList,Package,PlusCircle,User,Users,} from "lucide-react";

import {SidebarMenu,SidebarMenuButton,SidebarMenuItem,} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const menuItemsByRole = {
    customer: [
        { name: "My Rentals", url: "/customer/myRentals", icon: BriefcaseBusiness },
        { name: "Favorites", url: "/customer/favorites", icon: Bookmark },
        { name: "Profile", url: "/profile", icon: User },
    ],
    owner: [
        { name: "Add Equipment", url: "/owner/addEquipment", icon: PlusCircle },
        { name: "My Equipment", url: "/owner/myEquipment", icon: Package },
        { name: "My Equipment Rental", url: "/owner/myEquipmentRental", icon: ClipboardList },
        { name: "My Profile", url: "/profile", icon: User },
    ],
    admin: [
        { name: "All Users", url: "/admin/allUsers", icon: Users },
        { name: "All Equipment", url: "/admin/allEquipments", icon: Package },
        { name: "All Rentals", url: "/admin/allRentals", icon: ClipboardList },
        { name: "My Profile", url: "/profile", icon: User },
    ],
};

export type DashboardRole = keyof typeof menuItemsByRole;

export function DashboardSidebarNav({ role }: { role: DashboardRole }) {
    const pathname = usePathname();
    const items = menuItemsByRole[role] ?? menuItemsByRole.customer;

    return (
        <SidebarMenu className="gap-1.5">
            {items.map(({ name, url, icon: Icon }) => {
                const active = pathname === url || pathname.startsWith(`${url}/`);

                return (
                    <SidebarMenuItem key={name}>
                        <SidebarMenuButton
                            render={<Link href={url} aria-current={active ? "page" : undefined} />}
                            isActive={active}
                            className={cn(
                                "h-10 gap-3 rounded-xl px-2.5 text-[13px] font-semibold text-stone-600 transition-all duration-200",
                                "hover:bg-orange-50/80 hover:text-orange-700",
                                "data-active:bg-linear-to-r data-active:from-orange-50 data-active:to-amber-50/80 data-active:text-orange-700 data-active:shadow-sm data-active:ring-1 data-active:ring-orange-200/70"
                            )}
                        >
                            <span
                                className={cn(
                                    "grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-200",
                                    active
                                        ? "bg-linear-to-br from-orange-500 to-amber-400 text-white shadow-sm shadow-orange-500/25"
                                        : "bg-stone-100/80 text-stone-500 group-hover/menu-button:bg-orange-100/80 group-hover/menu-button:text-orange-600"
                                )}
                            >
                                <Icon className="size-4" aria-hidden="true" />
                            </span>

                            <span className="truncate">{name}</span>

                            {active && (
                                <span
                                    className="ml-auto size-1.5 shrink-0 rounded-full bg-orange-500 ring-4 ring-orange-100"
                                    aria-hidden="true"
                                />
                            )}
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                );
            })}
        </SidebarMenu>
    );
}
