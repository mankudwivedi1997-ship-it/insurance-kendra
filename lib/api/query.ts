import { paginationSchema } from "@/lib/validators/cms";

export function getPagination(url: string) {
  const searchParams = Object.fromEntries(new URL(url).searchParams.entries());
  const parsed = paginationSchema.parse(searchParams);
  const skip = (parsed.page - 1) * parsed.limit;

  return {
    ...parsed,
    skip,
    take: parsed.limit
  };
}
