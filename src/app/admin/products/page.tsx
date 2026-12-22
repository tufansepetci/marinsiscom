import React from "react";
import { asc, desc } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { AdminProductsClient } from "@/components/admin/AdminProductsClient";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const list = await db
    .select()
    .from(products)
    .orderBy(desc(products.featured), asc(products.sortOrder), desc(products.id));

  return <AdminProductsClient initialProducts={list} />;
}
