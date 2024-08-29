import { API_URL } from "@/request"
import { set } from "lodash";
import { cookies } from "next/headers";

const baseFetch = {
  get: (endPoint: string, shopId?: string | null | undefined) => {
    const sessionToken = cookies().get('sessionToken');
    const configs = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + sessionToken?.value,
      },
    };

    if (shopId) {
      set(configs.headers, 'x-api-key', shopId);
    }
    return fetch(`${API_URL}${endPoint}`, configs);
  },
  post: (endPoint: string, body: any, shopId?: string | null | undefined) => {
    const sessionToken = cookies().get('sessionToken');
    const configs = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + sessionToken?.value,
      },
      body: JSON.stringify(body),
    };

    if (shopId) {
      set(configs.headers, 'x-api-key', shopId);
    }

    return fetch(`${API_URL}${endPoint}`, configs);
  },
  put: (endPoint: string, body: any, shopId?: string | null | undefined) => {
    const sessionToken = cookies().get('sessionToken');
    const configs = {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + sessionToken?.value,
      },
      body: JSON.stringify(body),
    };

    if (shopId) {
      set(configs.headers, 'x-api-key', shopId);
    }

    return fetch(`${API_URL}${endPoint}`, configs);
  },
  delete: (endPoint: string, shopId?: string | null | undefined) => {
    const sessionToken = cookies().get('sessionToken');
    const configs = {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + sessionToken?.value,
      },
    };
    if (shopId) {
      set(configs.headers, 'x-api-key', shopId);
    }
    return fetch(`${API_URL}${endPoint}`, configs);
  },
};

export default baseFetch;
