"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Pencil, RefreshCw, Trash2 } from "lucide-react";

type AdminMode = "categories" | "companies" | "plans";

type OptionRecord = {
  id: string;
  name: string;
  slug: string;
};

type CompanyRecord = OptionRecord & {
  summary?: string | null;
  websiteUrl?: string | null;
  status: string;
  categoryId?: string | null;
  category?: OptionRecord | null;
  _count?: { plans?: number };
};

type CategoryRecord = OptionRecord & {
  summary: string;
  description?: string | null;
  status: string;
  _count?: { companies?: number; plans?: number };
};

type PlanRecord = OptionRecord & {
  summary: string;
  description?: string | null;
  premiumNote?: string | null;
  features?: unknown;
  benefits?: unknown;
  exclusions?: unknown;
  insuranceType?: string | null;
  sumInsured?: number | null;
  minPremium?: number | null;
  maxPremium?: number | null;
  waitingPeriod?: string | null;
  copay?: string | null;
  roomRent?: string | null;
  bonus?: string | null;
  networkHospitalNote?: string | null;
  premiumBands?: unknown;
  recommended?: boolean;
  status: string;
  categoryId: string;
  companyId?: string | null;
  category?: OptionRecord;
  company?: OptionRecord | null;
};

type ApiList<T> = {
  data?: {
    items?: T[];
  };
};

const endpoints = {
  categories: "/api/admin/insurance-categories",
  companies: "/api/admin/insurance-companies",
  plans: "/api/admin/plans"
};

const emptyCategory = {
  name: "",
  slug: "",
  summary: "",
  description: "",
  status: "PUBLISHED"
};

const emptyCompany = {
  name: "",
  slug: "",
  summary: "",
  websiteUrl: "",
  categoryId: "",
  status: "PUBLISHED"
};

const emptyPlan = {
  name: "",
  slug: "",
  summary: "",
  description: "",
  premiumNote: "",
  features: "",
  benefits: "",
  exclusions: "",
  insuranceType: "Health",
  sumInsured: "",
  minPremium: "",
  maxPremium: "",
  waitingPeriod: "",
  copay: "",
  roomRent: "",
  bonus: "",
  networkHospitalNote: "",
  premiumBands: "[]",
  recommended: false,
  status: "PUBLISHED",
  categoryId: "",
  companyId: ""
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function linesToArray(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function listToLines(value: unknown) {
  if (Array.isArray(value)) return value.map(String).join("\n");
  if (typeof value === "string") return value;
  return "";
}

function parseJson(value: string) {
  if (!value.trim()) return null;
  try {
    return JSON.parse(value);
  } catch {
    throw new Error("Invalid JSON");
  }
}

function inputClass() {
  return "min-h-11 rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-brand-blue focus:ring-2 focus:ring-blue-100";
}

export function ComparisonAdmin({ mode }: { mode: AdminMode }) {
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [companies, setCompanies] = useState<CompanyRecord[]>([]);
  const [plans, setPlans] = useState<PlanRecord[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [categoryForm, setCategoryForm] = useState(emptyCategory);
  const [companyForm, setCompanyForm] = useState(emptyCompany);
  const [planForm, setPlanForm] = useState(emptyPlan);

  const title = {
    categories: "Insurance Categories",
    companies: "Insurance Companies",
    plans: "Comparison Plans"
  }[mode];

  const description = {
    categories: "Create the insurance types used by plans, companies, leads and comparison filters.",
    companies: "Add insurers and connect them with categories before assigning plans.",
    plans: "Add comparison-ready policy data, manual premium bands, benefits, exclusions and recommendation status."
  }[mode];

  const records = useMemo(() => {
    if (mode === "categories") return categories;
    if (mode === "companies") return companies;
    return plans;
  }, [categories, companies, mode, plans]);

  async function loadData() {
    setIsLoading(true);
    setNotice("");

    try {
      const [categoryResponse, companyResponse, planResponse] = await Promise.all([
        fetch(`${endpoints.categories}?limit=100`),
        fetch(`${endpoints.companies}?limit=100`),
        fetch(`${endpoints.plans}?limit=100`)
      ]);
      const [categoryPayload, companyPayload, planPayload] = (await Promise.all([
        categoryResponse.json(),
        companyResponse.json(),
        planResponse.json()
      ])) as [ApiList<CategoryRecord>, ApiList<CompanyRecord>, ApiList<PlanRecord>];

      setCategories(categoryPayload.data?.items || []);
      setCompanies(companyPayload.data?.items || []);
      setPlans(planPayload.data?.items || []);
    } catch {
      setNotice("Unable to load admin data. Check database connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function resetForm() {
    setEditingId(null);
    setCategoryForm(emptyCategory);
    setCompanyForm(emptyCompany);
    setPlanForm(emptyPlan);
  }

  function editRecord(record: CategoryRecord | CompanyRecord | PlanRecord) {
    setEditingId(record.id);

    if (mode === "categories") {
      const category = record as CategoryRecord;
      setCategoryForm({
        name: category.name,
        slug: category.slug,
        summary: category.summary,
        description: category.description || "",
        status: category.status
      });
    }

    if (mode === "companies") {
      const company = record as CompanyRecord;
      setCompanyForm({
        name: company.name,
        slug: company.slug,
        summary: company.summary || "",
        websiteUrl: company.websiteUrl || "",
        categoryId: company.categoryId || company.category?.id || "",
        status: company.status
      });
    }

    if (mode === "plans") {
      const plan = record as PlanRecord;
      setPlanForm({
        name: plan.name,
        slug: plan.slug,
        summary: plan.summary,
        description: plan.description || "",
        premiumNote: plan.premiumNote || "",
        features: listToLines(plan.features),
        benefits: listToLines(plan.benefits),
        exclusions: listToLines(plan.exclusions),
        insuranceType: plan.insuranceType || "Health",
        sumInsured: String(plan.sumInsured || ""),
        minPremium: String(plan.minPremium || ""),
        maxPremium: String(plan.maxPremium || ""),
        waitingPeriod: plan.waitingPeriod || "",
        copay: plan.copay || "",
        roomRent: plan.roomRent || "",
        bonus: plan.bonus || "",
        networkHospitalNote: plan.networkHospitalNote || "",
        premiumBands: plan.premiumBands ? JSON.stringify(plan.premiumBands, null, 2) : emptyPlan.premiumBands,
        recommended: Boolean(plan.recommended),
        status: plan.status,
        categoryId: plan.categoryId || plan.category?.id || "",
        companyId: plan.companyId || plan.company?.id || ""
      });
    }
  }

  async function saveRecord() {
    let bands: unknown = null;
    if (mode === "plans") {
      try {
        bands = parseJson(planForm.premiumBands);
      } catch {
        setNotice("Premium bands must be valid JSON. Use [] when no verified premiums are available.");
        return;
      }
    }
    setIsSaving(true);
    setNotice("");

    const endpoint = endpoints[mode];
    const url = editingId ? `${endpoint}/${editingId}` : endpoint;
    const method = editingId ? "PATCH" : "POST";
    const payload =
      mode === "categories"
        ? categoryForm
        : mode === "companies"
          ? { ...companyForm, websiteUrl: companyForm.websiteUrl || null, categoryId: companyForm.categoryId || null }
          : {
              ...planForm,
              sumInsured: planForm.sumInsured ? Number(planForm.sumInsured) : null,
              minPremium: planForm.minPremium ? Number(planForm.minPremium) : null,
              maxPremium: planForm.maxPremium ? Number(planForm.maxPremium) : null,
              categoryId: planForm.categoryId,
              companyId: planForm.companyId || null,
              features: linesToArray(planForm.features),
              benefits: linesToArray(planForm.benefits),
              exclusions: linesToArray(planForm.exclusions),
              premiumBands: bands
            };

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        setNotice("Unable to save. Please check required fields and unique slugs.");
        return;
      }

      setNotice(editingId ? "Record updated successfully." : "Record created successfully.");
      resetForm();
      await loadData();
    } catch {
      setNotice("Unable to save right now. Check the database connection.");
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteRecord(id: string) {
    const confirmed = window.confirm("Delete this record? This action cannot be undone.");
    if (!confirmed) return;

    setNotice("");

    try {
      const response = await fetch(`${endpoints[mode]}/${id}`, { method: "DELETE" });
      if (!response.ok) {
        setNotice("Unable to delete this record. It may be linked to plans or leads.");
        return;
      }
      await loadData();
      setNotice("Record deleted.");
    } catch {
      setNotice("Unable to delete right now.");
    }
  }

  return (
    <div className="grid gap-4">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">Comparison Admin</p>
        <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-950 sm:text-3xl">{title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
          </div>
          <button
            type="button"
            onClick={loadData}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Refresh
          </button>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-950">{editingId ? "Edit Record" : "Add New Record"}</h2>
          {editingId ? (
            <button type="button" onClick={resetForm} className="text-sm font-semibold text-brand-blue">
              Cancel edit
            </button>
          ) : null}
        </div>

        {mode === "categories" ? (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <TextInput label="Name" value={categoryForm.name} onChange={(value) => setCategoryForm((form) => ({ ...form, name: value, slug: form.slug || slugify(value) }))} />
            <TextInput label="Slug" value={categoryForm.slug} onChange={(value) => setCategoryForm((form) => ({ ...form, slug: slugify(value) }))} />
            <TextInput label="Summary" value={categoryForm.summary} onChange={(value) => setCategoryForm((form) => ({ ...form, summary: value }))} className="md:col-span-2" />
            <TextArea label="Description" value={categoryForm.description} onChange={(value) => setCategoryForm((form) => ({ ...form, description: value }))} className="md:col-span-2" />
            <StatusSelect value={categoryForm.status} onChange={(value) => setCategoryForm((form) => ({ ...form, status: value }))} />
          </div>
        ) : null}

        {mode === "companies" ? (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <TextInput label="Company Name" value={companyForm.name} onChange={(value) => setCompanyForm((form) => ({ ...form, name: value, slug: form.slug || slugify(value) }))} />
            <TextInput label="Slug" value={companyForm.slug} onChange={(value) => setCompanyForm((form) => ({ ...form, slug: slugify(value) }))} />
            <TextInput label="Website URL" value={companyForm.websiteUrl} onChange={(value) => setCompanyForm((form) => ({ ...form, websiteUrl: value }))} />
            <SelectInput label="Category" value={companyForm.categoryId} onChange={(value) => setCompanyForm((form) => ({ ...form, categoryId: value }))} options={categories.map((category) => ({ label: category.name, value: category.id }))} />
            <TextArea label="Summary" value={companyForm.summary} onChange={(value) => setCompanyForm((form) => ({ ...form, summary: value }))} className="md:col-span-2" />
            <StatusSelect value={companyForm.status} onChange={(value) => setCompanyForm((form) => ({ ...form, status: value }))} />
          </div>
        ) : null}

        {mode === "plans" ? (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <TextInput label="Plan Name" value={planForm.name} onChange={(value) => setPlanForm((form) => ({ ...form, name: value, slug: form.slug || slugify(value) }))} />
            <TextInput label="Slug" value={planForm.slug} onChange={(value) => setPlanForm((form) => ({ ...form, slug: slugify(value) }))} />
            <SelectInput label="Category" value={planForm.categoryId} onChange={(value) => setPlanForm((form) => ({ ...form, categoryId: value }))} options={categories.map((category) => ({ label: category.name, value: category.id }))} />
            <SelectInput label="Company" value={planForm.companyId} onChange={(value) => setPlanForm((form) => ({ ...form, companyId: value }))} options={companies.map((company) => ({ label: company.name, value: company.id }))} />
            <SelectInput label="Insurance Type" value={planForm.insuranceType} onChange={(value) => setPlanForm((form) => ({ ...form, insuranceType: value }))} options={["Health", "Term", "Motor"].map((value) => ({ label: value, value }))} />
            <StatusSelect value={planForm.status} onChange={(value) => setPlanForm((form) => ({ ...form, status: value }))} />
            <TextInput label="Sum Insured" type="number" value={planForm.sumInsured} onChange={(value) => setPlanForm((form) => ({ ...form, sumInsured: value }))} />
            <TextInput label="Minimum Premium" type="number" value={planForm.minPremium} onChange={(value) => setPlanForm((form) => ({ ...form, minPremium: value }))} />
            <TextInput label="Maximum Premium" type="number" value={planForm.maxPremium} onChange={(value) => setPlanForm((form) => ({ ...form, maxPremium: value }))} />
            <TextInput label="Waiting Period" value={planForm.waitingPeriod} onChange={(value) => setPlanForm((form) => ({ ...form, waitingPeriod: value }))} />
            <TextInput label="Copay" value={planForm.copay} onChange={(value) => setPlanForm((form) => ({ ...form, copay: value }))} />
            <TextInput label="Room Rent" value={planForm.roomRent} onChange={(value) => setPlanForm((form) => ({ ...form, roomRent: value }))} />
            <TextInput label="Bonus" value={planForm.bonus} onChange={(value) => setPlanForm((form) => ({ ...form, bonus: value }))} />
            <TextInput label="Network Hospital Note" value={planForm.networkHospitalNote} onChange={(value) => setPlanForm((form) => ({ ...form, networkHospitalNote: value }))} />
            <TextArea label="Summary" value={planForm.summary} onChange={(value) => setPlanForm((form) => ({ ...form, summary: value }))} className="md:col-span-2" />
            <TextArea label="Description" value={planForm.description} onChange={(value) => setPlanForm((form) => ({ ...form, description: value }))} className="md:col-span-2" />
            <TextArea label="Benefits, one per line" value={planForm.benefits} onChange={(value) => setPlanForm((form) => ({ ...form, benefits: value }))} />
            <TextArea label="Exclusions, one per line" value={planForm.exclusions} onChange={(value) => setPlanForm((form) => ({ ...form, exclusions: value }))} />
            <TextArea label="Features, one per line" value={planForm.features} onChange={(value) => setPlanForm((form) => ({ ...form, features: value }))} />
            <TextArea label="Premium bands JSON" value={planForm.premiumBands} onChange={(value) => setPlanForm((form) => ({ ...form, premiumBands: value }))} />
            <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
              <input type="checkbox" checked={planForm.recommended} onChange={(event) => setPlanForm((form) => ({ ...form, recommended: event.target.checked }))} />
              Mark as recommended
            </label>
          </div>
        ) : null}

        <button
          type="button"
          disabled={isSaving}
          onClick={saveRecord}
          className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-brand-blue px-5 text-sm font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isSaving ? "Saving..." : editingId ? "Update Record" : "Create Record"}
        </button>
        {notice ? <p className="mt-4 rounded-md bg-blue-50 p-3 text-sm text-brand-blue">{notice}</p> : null}
      </section>

      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-lg font-bold text-slate-950">Current Records</h2>
          <p className="mt-1 text-sm text-slate-600">{isLoading ? "Loading records..." : `${records.length} record${records.length === 1 ? "" : "s"} found`}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[760px] w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Details</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((record) => (
                <tr key={record.id}>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-slate-950">{record.name}</p>
                    <p className="text-xs text-slate-500">{record.slug}</p>
                  </td>
                  <td className="px-4 py-4 text-slate-700">{record.status}</td>
                  <td className="px-4 py-4 text-slate-700">{getRecordDetail(mode, record)}</td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => editRecord(record)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50" aria-label="Edit">
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => deleteRecord(record.id)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-red-200 text-red-600 hover:bg-red-50" aria-label="Delete">
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function getRecordDetail(mode: AdminMode, record: CategoryRecord | CompanyRecord | PlanRecord) {
  if (mode === "categories") {
    const category = record as CategoryRecord;
    return `${category._count?.plans || 0} plans, ${category._count?.companies || 0} companies`;
  }

  if (mode === "companies") {
    const company = record as CompanyRecord;
    return `${company.category?.name || "No category"} · ${company._count?.plans || 0} plans`;
  }

  const plan = record as PlanRecord;
  return `${plan.company?.name || "No company"} · ${plan.insuranceType || "Insurance"} · ${plan.recommended ? "Recommended" : "Standard"}`;
}

function TextInput({ label, value, onChange, type = "text", className = "" }: { label: string; value: string; onChange: (value: string) => void; type?: string; className?: string }) {
  return (
    <label className={`grid gap-1 text-sm font-semibold text-slate-700 ${className}`}>
      {label}
      <input className={inputClass()} type={type} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function TextArea({ label, value, onChange, className = "" }: { label: string; value: string; onChange: (value: string) => void; className?: string }) {
  return (
    <label className={`grid gap-1 text-sm font-semibold text-slate-700 ${className}`}>
      {label}
      <textarea className={`${inputClass()} min-h-28 py-3`} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function SelectInput({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: { label: string; value: string }[] }) {
  return (
    <label className="grid gap-1 text-sm font-semibold text-slate-700">
      {label}
      <select className={inputClass()} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function StatusSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <SelectInput
      label="Status"
      value={value}
      onChange={onChange}
      options={[
        { label: "Published", value: "PUBLISHED" },
        { label: "Draft", value: "DRAFT" },
        { label: "Archived", value: "ARCHIVED" }
      ]}
    />
  );
}
