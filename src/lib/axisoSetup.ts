/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import axios, { AxiosError, AxiosResponse } from "axios";
import { baseUrl } from "@/config";

export const apiRequest = axios.create({
  baseURL: baseUrl,
  withCredentials: true,
  timeout: 0,
});

// RESPONSE INTERCEPTOR
apiRequest.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  (error: AxiosError) => {
    const status = error?.response?.status;
    const url = error?.config?.url;

    if (status === 401) {
      console.warn("[AXIOS 401]", { url, status, message: error.message });
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
      }
    }

    return Promise.reject(error);
  },
);

// FETCH GET HELPER
interface GetRequestOptions extends Omit<RequestInit, "method" | "body"> {
  params?: Record<string, string | number | boolean | undefined | null>;
}

function buildGetUrl(
  endpoint: string,
  params?: GetRequestOptions["params"],
): string {
  const normalizedBase = baseUrl.replace(/\/+$/, "");
  const normalizedPath = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const fullUrl = endpoint.startsWith("http")
    ? endpoint
    : `${normalizedBase}${normalizedPath}`;

  if (!params) return fullUrl;

  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== "") {
      searchParams.set(key, String(val));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `${fullUrl}?${queryString}` : fullUrl;
}

export async function getRequest<T = any>(
  endpoint: string,
  options: GetRequestOptions = {},
): Promise<T> {
  const { params, headers, ...rest } = options;
  const url = buildGetUrl(endpoint, params);

  const response = await fetch(url, {
    method: "GET",
    credentials: "include",
    cache: rest.cache ?? "no-store",
    headers: {
      Accept: "application/json",
      ...headers,
    },
    ...rest,
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : ((await response.text()) as unknown as T);

  // console.log("[GET]", {
  //   url,
  //   status: response.status,
  //   ok: response.ok,
  //   res: data,
  // });

  if (response.status === 401) {
    console.warn("[GET 401]", { url, status: response.status });
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
    }
    throw new Error("Unauthorized (401)");
  }

  if (!response.ok) {
    const message =
      typeof data === "object" && data !== null && "message" in data
        ? String((data as any).message)
        : `GET ${endpoint} failed with status ${response.status}`;
    throw new Error(message);
  }

  return data as T;
}
