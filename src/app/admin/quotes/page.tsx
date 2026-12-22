import React from "react";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { quotes } from "@/db/schema";
import { AdminQuotesClient } from "@/components/admin/AdminEntitiesClient";

export const dynamic = "force-dynamic";

export default async function AdminQuotesPage() {
  const list = await db.select().from(quotes).orderBy(desc(quotes.id));
  return <AdminQuotesClient initialQuotes={list} />;
}
