import { API_URL } from "@/request";

export async function POST(req: Request) {
  const credentials = await req.json();
  try {
    const res = await fetch(`${API_URL}/api/v1/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const response = await res.json();
    const accessToken = response?.payload?.accessToken;
    if (!accessToken) {
      return Response.json(response, {
        status: 400
      });
    }

    if (res.ok && accessToken) {
      return Response.json(response, {
        status: 200,
        headers: {
          'Set-Cookie': [
            `sessionToken=${accessToken}; Path=/; HttpOnly`,
            `role=${response?.payload?.role?.toString() || '0'}; Path=/;`,
            `fullName=${response?.payload?.fullName || ''}; Path=/;`
          ].join(', ')
        }
      });
    }
    throw response;
  } catch (error: any) {
    return Response.json(error, { status: 500 });
  }
}