import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type Tone = "orange" | "emerald" | "sky" | "amber" | "violet";

const toneStyles: Record<Tone, { icon: string; bar: string }> = {
    orange: {
        icon: "bg-orange-50 text-orange-600 ring-orange-100",
        bar: "from-orange-500 to-amber-400",
    },
    emerald: {
        icon: "bg-emerald-50 text-emerald-600 ring-emerald-100",
        bar: "from-emerald-500 to-teal-400",
    },
    sky: {
        icon: "bg-sky-50 text-sky-600 ring-sky-100",
        bar: "from-sky-500 to-cyan-400",
    },
    amber: {
        icon: "bg-amber-50 text-amber-600 ring-amber-100",
        bar: "from-amber-500 to-yellow-400",
    },
    violet: {
        icon: "bg-violet-50 text-violet-600 ring-violet-100",
        bar: "from-violet-500 to-purple-400",
    },
};

const statusStyles: Record<string, string> = {
    paid: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    pending: "bg-amber-50 text-amber-700 ring-amber-200",
    cancelled: "bg-rose-50 text-rose-700 ring-rose-200",
    failed: "bg-rose-50 text-rose-700 ring-rose-200",
    rejected: "bg-rose-50 text-rose-700 ring-rose-200",
    refunded: "bg-sky-50 text-sky-700 ring-sky-200",
};

export const formatCurrency = (amount?: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(Number(amount) || 0);

export const formatDate = (date?: string) => {
    if (!date) return "—";
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return "—";
    return parsed.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

export function OverviewHero({
    badge,
    title,
    description,
    children,
}: {
    badge: string;
    title: string;
    description: string;
    children?: React.ReactNode;
}) {
    return (
        <section className="relative overflow-hidden rounded-2xl border border-orange-100 bg-linear-to-br from-orange-50 via-white to-amber-50 p-4 shadow-sm sm:rounded-3xl sm:p-6 lg:p-7">
            <div
                className="pointer-events-none absolute -top-16 -right-12 size-48 rounded-full bg-orange-200/40 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -bottom-20 -left-10 size-44 rounded-full bg-amber-200/30 blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(120,113,108,0.10)_1px,transparent_1px)] bg-size-[22px_22px] mask-[linear-gradient(to_bottom,black,transparent_85%)]"
                aria-hidden="true"
            />

            <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] text-orange-700 uppercase ring-1 ring-orange-100 sm:text-[10px]">
                    <span className="size-1.5 rounded-full bg-orange-500" aria-hidden="true" />
                    {badge}
                </span>

                <h1 className="mt-3 max-w-2xl text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl lg:text-3xl">
                    {title}
                </h1>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-stone-500 sm:mt-2 sm:text-sm">
                    {description}
                </p>

                {children ? (
                    <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                        {children}
                    </div>
                ) : null}
            </div>
        </section>
    );
}

export function HeroAction({
    href,
    variant = "primary",
    children,
}: {
    href: string;
    variant?: "primary" | "secondary";
    children: React.ReactNode;
}) {
    return (
        <Link
            href={href}
            className={cn(
                "inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition-all duration-200 sm:w-auto sm:text-sm",
                variant === "primary"
                    ? "bg-linear-to-r from-orange-600 to-amber-500 text-white shadow-lg shadow-orange-600/20 hover:from-orange-500 hover:to-amber-400 hover:shadow-orange-500/30"
                    : "border border-stone-200 bg-white/80 text-stone-700 shadow-sm hover:border-orange-200 hover:bg-white hover:text-orange-700"
            )}
        >
            {children}
        </Link>
    );
}

export function StatCard({
    icon: Icon,
    label,
    value,
    hint,
    tone = "orange",
}: {
    icon: LucideIcon;
    label: string;
    value: React.ReactNode;
    hint?: string;
    tone?: Tone;
}) {
    const styles = toneStyles[tone];

    return (
        <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-4">
            <div
                className={cn("absolute inset-x-0 top-0 h-0.5 bg-linear-to-r", styles.bar)}
                aria-hidden="true"
            />

            <div className="flex items-center gap-2.5">
                <span
                    className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-xl ring-1",
                        styles.icon
                    )}
                >
                    <Icon className="size-4" aria-hidden="true" />
                </span>
                <p className="min-w-0 text-[10px] font-bold leading-tight tracking-[0.12em] text-stone-400 uppercase sm:text-[11px]">
                    {label}
                </p>
            </div>

            <p className="mt-3 truncate text-2xl font-extrabold tracking-tight text-slate-900">
                {value}
            </p>

            {hint ? (
                <p className="mt-0.5 truncate text-[10px] text-stone-400 sm:text-[11px]">
                    {hint}
                </p>
            ) : null}
        </div>
    );
}

export function Panel({
    title,
    description,
    action,
    children,
    className,
}: {
    title: string;
    description?: string;
    action?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section
            className={cn(
                "rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm sm:p-5",
                className
            )}
        >
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <h2 className="text-sm font-bold text-slate-900 sm:text-base">{title}</h2>
                    {description ? (
                        <p className="mt-0.5 text-[11px] text-stone-500 sm:text-xs">
                            {description}
                        </p>
                    ) : null}
                </div>
                {action ? <div className="shrink-0">{action}</div> : null}
            </div>

            <div className="mt-3 sm:mt-4">{children}</div>
        </section>
    );
}

export function PanelAction({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="inline-flex items-center gap-1 text-[10px] font-bold text-orange-700 transition-colors hover:text-orange-800 sm:text-xs"
        >
            {children}
            <ArrowUpRight className="size-3" aria-hidden="true" />
        </Link>
    );
}

export function StatusPill({ status }: { status?: string }) {
    const key = (status || "").toLowerCase();
    const className = statusStyles[key] ?? "bg-stone-50 text-stone-600 ring-stone-200";

    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold whitespace-nowrap capitalize ring-1 sm:text-[10px]",
                className
            )}
        >
            {status || "Unknown"}
        </span>
    );
}

export function PanelEmptyState({
    icon: Icon,
    title,
    description,
    children,
}: {
    icon: LucideIcon;
    title: string;
    description: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="flex flex-col items-center justify-center rounded-xl bg-stone-50/70 px-4 py-8 text-center ring-1 ring-stone-100">
            <span className="grid size-10 place-items-center rounded-xl bg-white text-orange-600 shadow-sm ring-1 ring-orange-100">
                <Icon className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-2.5 text-xs font-bold text-slate-900">{title}</p>
            <p className="mt-0.5 max-w-xs text-[10px] leading-relaxed text-stone-500">
                {description}
            </p>
            {children ? <div className="mt-3">{children}</div> : null}
        </div>
    );
}

export type QuickAction = {
    href: string;
    title: string;
    description: string;
    icon: LucideIcon;
};

export function QuickActions({ actions }: { actions: QuickAction[] }) {
    return (
        <Panel
            title="Quick actions"
            description="The tools you need, one click away."
        >
            <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                {actions.map(({ href, title, description, icon: Icon }) => (
                    <Link
                        key={title}
                        href={href}
                        className="group flex items-center gap-3 rounded-xl border border-stone-200/90 bg-stone-50/60 p-3 transition-all duration-200 hover:border-orange-200 hover:bg-orange-50/60"
                    >
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-orange-600 shadow-sm ring-1 ring-stone-200 transition-colors group-hover:text-orange-700 group-hover:ring-orange-200">
                            <Icon className="size-4" aria-hidden="true" />
                        </span>

                        <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-bold text-slate-900 sm:text-[13px]">
                                {title}
                            </span>
                            <span className="mt-0.5 block truncate text-[10px] text-stone-500 sm:text-[11px]">
                                {description}
                            </span>
                        </span>

                        <ArrowUpRight
                            className="size-3.5 shrink-0 text-stone-300 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500"
                            aria-hidden="true"
                        />
                    </Link>
                ))}
            </div>
        </Panel>
    );
}
