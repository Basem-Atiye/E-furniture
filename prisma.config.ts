import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Load environment variables from .env file
config();

// For Supabase: Migrations should use direct connection (port 5432) not pooler (port 6543)
// The pooler doesn't support prepared statements that Prisma migrations need
const getDatabaseUrl = () => {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set in environment variables");
  }
  
  // If using Supabase pooler (port 6543), switch to direct connection (port 5432)
  if (url.includes(':6543')) {
    return url.replace(':6543', ':5432');
  }
  
  return url;
};

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: getDatabaseUrl(),
  },
});



