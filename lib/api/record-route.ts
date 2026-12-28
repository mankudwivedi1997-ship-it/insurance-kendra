import type { NextRequest } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/api/admin";
import { created, ok, noContent, serverError } from "@/lib/api/responses";

type Store = {
  findMany: () => Promise<unknown>;
  create: (args: { data: never }) => Promise<unknown>;
  update: (args: { where: { id: string }; data: never }) => Promise<unknown>;
  delete: (args: { where: { id: string } }) => Promise<unknown>;
};
export function recordRoutes(store: Store, schema: z.ZodType) {
  return {
    async list(request: NextRequest) {
      const error = requireAdmin(request); if (error) return error;
      try { return ok(await store.findMany()); } catch (e) { return serverError(e); }
    },
    async create(request: NextRequest) {
      const error = requireAdmin(request); if (error) return error;
      try { return created(await store.create({ data: schema.parse(await request.json()) as never })); } catch (e) { return serverError(e); }
    },
    async update(request: NextRequest, id: string) {
      const error = requireAdmin(request); if (error) return error;
      try { return ok(await store.update({ where: { id }, data: schema.parse(await request.json()) as never })); } catch (e) { return serverError(e); }
    },
    async remove(request: NextRequest, id: string) {
      const error = requireAdmin(request); if (error) return error;
      try { await store.delete({ where: { id } }); return noContent(); } catch (e) { return serverError(e); }
    }
  };
}
