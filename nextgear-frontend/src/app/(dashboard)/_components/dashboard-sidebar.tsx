

import { ShieldCheck, Store, UserRound } from "lucide-react";
import {Sidebar,SidebarContent,SidebarFooter,SidebarGroup,SidebarGroupLabel,SidebarHeader,} from "@/components/ui/sidebar";
import { getSession } from "@/lib/core/server";
import { DashboardSidebarNav, type DashboardRole } from "./dashboard-sidebar-nav";

const roleMeta = {
    customer: {
        label: "Customer workspace",
        icon: UserRound,
        badgeBg: "bg-sky-100 text-sky-800 border-sky-200",
        dot: "bg-sky-600",
    },
    owner: {
        label: "Owner workspace",
        icon: Store,
        badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
        dot: "bg-emerald-600",
    },
    admin: {
        label: "Admin workspace",
        icon: ShieldCheck,
        badgeBg: "bg-amber-100 text-amber-800 border-amber-200",
        dot: "bg-amber-600",
    },
};

export async function DashboardSidebar() {
    const session = await getSession();

    if (!session) {
        return null;
    }

    const role = session.user.userRole as DashboardRole;
    const {
        label: roleLabel,
        icon: RoleIcon,
        badgeBg,
        dot,
    } = roleMeta[role] ?? roleMeta.customer;
    const initial = session.user.name?.charAt(0).toUpperCase() || "U";
    const image = session.user.image;

    return (
        <Sidebar
            className="border-stone-200 bg-stone-50 **:data-[slot=sidebar-inner]:bg-stone-50"
            style={
                {
                    "--sidebar": "oklch(0.985 0.003 75)",
                    "--sidebar-foreground": "oklch(0.32 0.01 50)",
                    "--sidebar-accent": "oklch(0.96 0.02 70)",
                    "--sidebar-accent-foreground": "oklch(0.55 0.18 45)",
                    "--sidebar-border": "oklch(0.91 0.008 75)",
                    "--sidebar-ring": "oklch(0.70 0.16 50)",
                } as React.CSSProperties
            }
        >
            <SidebarHeader className="gap-3.5 px-3 pt-4 pb-2">

                {/* Solid Workspace Role Card */}
                <div className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-white p-2.5 shadow-2xs">
                    <span
                        className={`grid size-8 shrink-0 place-items-center rounded-lg border ${badgeBg}`}
                    >
                        <RoleIcon className="size-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                            <span className={`size-1.5 rounded-full ${dot}`} aria-hidden="true" />
                            <p className="text-[9px] font-bold tracking-[0.14em] text-stone-400 uppercase">
                                Workspace
                            </p>
                        </div>
                        <p className="mt-0.5 truncate text-xs font-bold text-stone-900">
                            {roleLabel}
                        </p>
                    </div>
                </div>
            </SidebarHeader>

            <SidebarContent className="px-1">
                <SidebarGroup className="p-2">
                    <SidebarGroupLabel className="px-2 text-[10px] font-bold tracking-[0.16em] text-stone-400 uppercase">
                        Menu
                    </SidebarGroupLabel>

                    <DashboardSidebarNav role={role} />
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="gap-1 border-t border-stone-200 bg-stone-50 p-3">
                <div className="group flex items-center gap-2.5 rounded-xl  p-2.5 shadow-2xs transition-colors duration-200 hover:border-stone-300 hover:bg-stone-100">
                    <span
                        className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-linear-to-br from-stone-800 to-stone-950 bg-cover bg-center text-xs font-bold text-amber-50 ring-2 ring-stone-200"
                        style={image ? { backgroundImage: `url(${image})` } : undefined}
                    >
                        {!image && initial}
                    </span>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-stone-900">
                            {session.user.name}
                        </p>
                        <p className="truncate text-[10px] text-stone-500">
                            {session.user.email}
                        </p>
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
