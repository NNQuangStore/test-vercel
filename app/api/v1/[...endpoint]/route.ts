import baseFetch from "@/app/api/baseFetch";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const endPoint = url.pathname + url.search;
  console.log('GET-endPoint', endPoint);
  const shopId = req.headers.get('shop_id');
  try {
    const res = await baseFetch.get(endPoint, shopId);

    const response = await res.json();
    if (res.ok) {
      return Response.json(response.payload, { status: 200 });
    }
    throw response;
  } catch (error: any) {
    return Response.json(error, { status: error?.code || 500 });
  }
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const endPoint = url.pathname + url.search;
  console.log('POST-endPoint', endPoint);
  const shopId = req.headers.get('shop_id');
  const body = await req.json();
  try {
    const res = await baseFetch.post(endPoint, body, shopId);
    const response = await res.json();
    if (res.ok) {
      return Response.json(response.payload, { status: 200 });
    }
    throw { status: res.status, response };
  } catch (error: any) {
    return Response.json(error.response, { status: error?.status || 500 });
  }
}

export async function PUT(req: Request) {
  const url = new URL(req.url);
  const endPoint = url.pathname + url.search;
  console.log('PUT-endPoint', endPoint);
  const shopId = req.headers.get('shop_id');
  const body = await req.json();
  try {
    const res = await baseFetch.put(endPoint, body, shopId);
    const response = await res.json();
    if (res.ok) {
      return Response.json(response.payload, { status: 200 });
    }
    throw response;
  } catch (error: any) {
    return Response.json(error, { status: error?.code || 500 });
  }
}

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const endPoint = url.pathname + url.search;
  console.log('DELETE-endPoint', endPoint);
  const shopId = req.headers.get('shop_id');
  try {
    const res = await baseFetch.delete(endPoint, shopId);
    const response = await res.json();
    if (res.ok) {
      return Response.json(response.payload, { status: 200 });
    }
    throw response;
  } catch (error: any) {
    return Response.json(error, { status: error?.code || 500 });
  }
}
