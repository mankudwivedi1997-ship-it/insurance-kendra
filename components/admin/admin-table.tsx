import { MoreHorizontal } from "lucide-react";
import { StatusBadge } from "@/components/admin/status-badge";

type AdminTableProps = {
  columns: string[];
  rows: string[][];
};

export function AdminTable({ columns, rows }: AdminTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              {columns.map((column) => (
                <th key={column} className="px-4 py-3 font-semibold">
                  {column}
                </th>
              ))}
              <th className="w-12 px-4 py-3" aria-label="Actions" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.join("-")} className="hover:bg-slate-50">
                {row.map((cell, index) => (
                  <td key={`${cell}-${index}`} className="px-4 py-4 text-slate-700">
                    {index === 0 ? <span className="font-semibold text-slate-950">{cell}</span> : shouldRenderStatus(cell) ? <StatusBadge value={cell} /> : cell}
                  </td>
                ))}
                <td className="px-4 py-4">
                  <button className="flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-950" aria-label="Open row actions">
                    <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function shouldRenderStatus(value: string) {
  const normalized = value.toLowerCase();
  return ["published", "draft", "complete", "missing", "needs", "new", "contacted", "closed", "active"].some((term) => normalized.includes(term));
}
