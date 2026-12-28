import Link from "next/link";
import { ArrowRight, Activity, Database, Globe2 } from "lucide-react";
import { AdminTable } from "@/components/admin/admin-table";
import { StatCard } from "@/components/admin/stat-card";
import { adminQuickActions } from "@/content/admin";
import { BarChart3, FileText, Users, Clock } from "lucide-react";
import { prisma } from "@/lib/db/prisma";

export async function DashboardOverview() {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  let data: { leads: number; today: number; pages: number; plans: number; recent: { name: string; mobile: string; insuranceType: string | null; createdAt: Date }[] } | null = null;
  try {
    const [leads, today, pages, plans, recent] = await prisma.$transaction([
      prisma.lead.count(),
      prisma.lead.count({ where: { createdAt: { gte: startOfToday } } }),
      prisma.page.count(),
      prisma.insurancePlan.count(),
      prisma.lead.findMany({ take: 5, orderBy: { createdAt: "desc" }, select: { name: true, mobile: true, insuranceType: true, createdAt: true } })
    ]);
    data = { leads, today, pages, plans, recent };
  } catch {
    // The dashboard can still render when the database is unavailable.
  }
  const metrics = [
    { label: "Total Leads", value: data?.leads, detail: "All inquiries", icon: Users },
    { label: "Today's Leads", value: data?.today, detail: "Since server midnight", icon: Clock },
    { label: "CMS Pages", value: data?.pages, detail: "Database records", icon: FileText },
    { label: "Insurance Plans", value: data?.plans, detail: "Database records", icon: BarChart3 }
  ];
  return (
    <div className="grid gap-4">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">Admin Dashboard</p>
            <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">Insurance Kendra Control Center</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
              Manage leads, CMS pages, insurance plans, blog content, SEO, media, and website settings from one operational workspace.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
            <div>
              <Activity className="mx-auto h-5 w-5 text-brand-blue" aria-hidden="true" />
              <p className="mt-1 text-xs font-medium text-slate-600">Live</p>
            </div>
            <div>
              <Database className="mx-auto h-5 w-5 text-brand-blue" aria-hidden="true" />
              <p className="mt-1 text-xs font-medium text-slate-600">CMS</p>
            </div>
            <div>
              <Globe2 className="mx-auto h-5 w-5 text-brand-blue" aria-hidden="true" />
              <p className="mt-1 text-xs font-medium text-slate-600">SEO</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <StatCard key={metric.label} {...metric} value={metric.value === undefined ? "Unavailable" : String(metric.value)} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <div className="grid gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-950">Recent Leads</h2>
            <Link href="/admin/leads" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-blue-800">
              View all
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {!data ? <p className="text-sm text-slate-600">Dashboard data is unavailable. Check the database connection.</p> : data.recent.length === 0 ? <p className="text-sm text-slate-600">No leads yet.</p> : (
            <AdminTable columns={["Name", "Mobile", "Insurance Type", "Date"]} rows={data.recent.map((lead) => [lead.name, lead.mobile, lead.insuranceType || "-", lead.createdAt.toLocaleDateString("en-IN")])} />
          )}
        </div>
        <aside className="grid gap-4">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">Quick Actions</h2>
            <div className="mt-4 grid gap-2">
              {adminQuickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link key={action.href} href={action.href} className="flex min-h-11 items-center justify-between rounded-md border border-slate-200 px-3 text-sm font-semibold text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-brand-blue">
                    <span className="flex items-center gap-2">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {action.label}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
