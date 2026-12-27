import Link from "next/link";
import { ArrowRight, Activity, Database, Globe2 } from "lucide-react";
import { AdminTable } from "@/components/admin/admin-table";
import { StatCard } from "@/components/admin/stat-card";
import { adminQuickActions, cmsQueue, dashboardMetrics, recentLeads } from "@/content/admin";

export function DashboardOverview() {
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
        {dashboardMetrics.map((metric) => (
          <StatCard key={metric.label} {...metric} />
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
          <AdminTable columns={["Name", "Mobile", "Insurance Type", "Status", "Date"]} rows={recentLeads.map((lead) => [lead.name, lead.mobile, lead.type, lead.status, lead.date])} />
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
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">CMS Queue</h2>
            <div className="mt-4 grid gap-3">
              {cmsQueue.map((item) => (
                <div key={item.item} className="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
                  <p className="text-sm font-semibold text-slate-950">{item.item}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.type} · {item.status} · {item.owner}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
