import queryString from "query-string";

// export const API_URL: string = 'https://api.ontiloo.com';
export const API_URL: string = 'https://sandbox.ontiloo.com';
 
export const paramsPasser = (params: Record<string, any>) => queryString.stringify(
  { ...params || {} },
  {
    arrayFormat: 'bracket', skipNull: true
  }
);
export type IArgumentType<T> = { arg: T };

export const request = async (method: 'GET' | 'POST' | 'DELETE' | 'PUT', endPoint: string, body?: any, shop_id?: string) => await fetch(endPoint, {
  method,
  body: body ? JSON.stringify(body) : null,
  headers: shop_id ? { 'shop_id': shop_id, } : {},
});
