import postgres from "postgres";

let sql: ReturnType<typeof postgres> | null = null;

export function getDatabaseUrl() {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    ""
  );
}

export function getSql() {
  const url = getDatabaseUrl();
  if (!url) {
    return null;
  }
  if (!sql) {
    sql = postgres(url, { max: 1, prepare: false });
  }
  return sql;
}

export function hasDatabase() {
  return Boolean(getDatabaseUrl());
}
