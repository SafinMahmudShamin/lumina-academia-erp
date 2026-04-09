import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);

export async function GET(req, { params }) {
  const resolvedParams = await params;
  return handler(req, { params: resolvedParams });
}

export async function POST(req, { params }) {
  const resolvedParams = await params;
  return handler(req, { params: resolvedParams });
}
