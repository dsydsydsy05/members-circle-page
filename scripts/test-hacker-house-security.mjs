import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const db = new PGlite();
const owner = "00000000-0000-4000-8000-000000000001";
const other = "00000000-0000-4000-8000-000000000002";
const admin = "00000000-0000-4000-8000-000000000003";
try {
  await db.exec(`
    CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
    CREATE SCHEMA auth;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$
      SELECT nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
    $$;
    GRANT USAGE ON SCHEMA public,auth TO anon,authenticated,service_role;
    CREATE FUNCTION public.has_role(uuid,text) RETURNS boolean LANGUAGE sql STABLE AS $$
      SELECT $1 = '${admin}'::uuid AND $2 = 'admin'
    $$;
    CREATE TABLE public.profiles(id uuid PRIMARY KEY);
    INSERT INTO public.profiles VALUES ('${owner}'),('${other}'),('${admin}');
  `);
  await db.exec(await readFile(new URL("../drizzle/migrations/0006_hacker_house_applications.sql", import.meta.url), "utf8"));
  await db.query("INSERT INTO public.hacker_house_applications(user_id,full_name,email,company_name,answers) VALUES ($1,'Test Founder','test@example.com','Test Startup','{}')", [owner]);
  const as = async (role, user = "") => {
    await db.exec("RESET ROLE");
    await db.query("SELECT set_config('request.jwt.claim.sub',$1,false)", [user]);
    await db.exec(`SET ROLE ${role}`);
  };
  await as("anon");
  await assert.rejects(db.query("SELECT email FROM public.hacker_house_applications"), /permission denied/);
  console.log("PASS visitors cannot read applicant emails or answers");
  await as("authenticated", owner);
  assert.equal((await db.query("SELECT full_name FROM public.hacker_house_applications")).rows[0]?.full_name, "Test Founder");
  console.log("PASS applicant can read their own application");
  await as("authenticated", other);
  assert.equal((await db.query("SELECT email FROM public.hacker_house_applications")).rows.length, 0);
  console.log("PASS another signed-in user cannot read the application");
  for (const sql of [
    `INSERT INTO public.hacker_house_applications(user_id,full_name,email,company_name,answers) VALUES ('${other}','Bypass','b@example.com','Bypass','{}')`,
    "UPDATE public.hacker_house_applications SET email='changed@example.com'",
    "DELETE FROM public.hacker_house_applications",
  ]) await assert.rejects(db.query(sql), /permission denied/);
  console.log("PASS browser writes cannot bypass server validation or change/delete applications");
  await as("authenticated", admin);
  assert.equal((await db.query("SELECT full_name FROM public.hacker_house_applications")).rows[0]?.full_name, "Test Founder");
  console.log("PASS administrator can read applications");
  await as("service_role");
  await assert.rejects(db.query("INSERT INTO public.hacker_house_applications(user_id,full_name,email,company_name,answers) VALUES ($1,'Duplicate','d@example.com','Duplicate','{}')", [owner]), /unique constraint/);
  console.log("PASS repeated submissions cannot create duplicate applications");
  await assert.rejects(db.query("INSERT INTO public.hacker_house_applications(user_id,full_name,email,company_name,answers) VALUES ($1,'Bad','b@example.com','Bad','[]')", [other]), /check constraint/);
  console.log("PASS database rejects malformed answer records");
} finally { await db.close(); }