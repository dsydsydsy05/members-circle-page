import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { hackerHouseApplicationSchema } from "./hacker-house-application";
import { S27_PROGRAMS } from "./s27-programs";

const savedApplicationSchema = z.object({
  id: z.string().uuid(), full_name: z.string(), email: z.string(), company_name: z.string(),
  answers: hackerHouseApplicationSchema, mailing_list_consent: z.boolean(), created_at: z.string(),
});
export type SavedHackerHouseApplication = z.infer<typeof savedApplicationSchema>;
const applicationColumns = "id,full_name,email,company_name,answers,mailing_list_consent,created_at";

export const submitHackerHouseApplication = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => hackerHouseApplicationSchema.parse(input))
  .handler(async ({ data, context }) => {
    if (Date.now() < Date.parse(S27_PROGRAMS.hackerHouse.opensAt)) throw new Error("Applications have not opened yet.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // The generated database types may lag an additive table migration.
    const database: SupabaseClient = supabaseAdmin;
    const { data: application, error } = await database.from("hacker_house_applications").insert({
      user_id: context.userId,
      full_name: data["full_name"], email: data["email"], company_name: data["company_name"],
      answers: data, mailing_list_consent: data["mailing_list"] === true,
    }).select(applicationColumns).single();
    if (error?.code === "23505") {
      const { data: existing, error: readError } = await database.from("hacker_house_applications")
        .select(applicationColumns).eq("user_id", context.userId).single();
      if (readError) throw new Error("Your submission could not be confirmed. Please try again.");
      return savedApplicationSchema.parse(existing);
    }
    if (error) throw new Error("Your application could not be saved. Please try again.");
    return savedApplicationSchema.parse(application);
  });

export const getMyHackerHouseApplication = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const database: SupabaseClient = context.supabase;
    const { data, error } = await database.from("hacker_house_applications").select(applicationColumns)
      .eq("user_id", context.userId).maybeSingle();
    if (error) throw new Error("Your application could not be loaded. Please try again.");
    return data ? savedApplicationSchema.parse(data) : null;
  });

export const listHackerHouseApplications = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ page: z.number().int().min(0).max(10000) }).strict().parse(input))
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (roleError || !isAdmin) throw new Error("Forbidden");
    const database: SupabaseClient = context.supabase;
    const { data: applications, count, error } = await database.from("hacker_house_applications")
      .select(applicationColumns, { count: "exact" }).order("created_at", { ascending: false })
      .order("id", { ascending: false }).range(data.page * 25, data.page * 25 + 24);
    if (error) throw new Error("Applications could not be loaded.");
    return { applications: savedApplicationSchema.array().parse(applications), total: count ?? 0 };
  });