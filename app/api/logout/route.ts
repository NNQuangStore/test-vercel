import { cookies } from "next/headers";

export async function POST(req: Request) {
  cookies().delete('sessionToken');
  return Response.json(true, {
    status: 200
  });
}