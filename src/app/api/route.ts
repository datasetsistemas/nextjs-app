import { cookies } from "next/headers"

export async function GET() {
  const cookie = cookies().get('teste')
  return Response.json({ cookie })
}