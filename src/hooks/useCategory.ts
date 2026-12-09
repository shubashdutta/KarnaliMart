"use client";

import { useQuery } from "@tanstack/react-query";
import { categorySerice } from "../services/category.sevice";

const servicesKey = ["services"];

export const useGetServiceList = () => {
  return useQuery({
    queryKey: servicesKey,
    queryFn: () => categorySerice.getAll(),
  });
};

export const useGetCategoryById = (id?: string) => {
  return useQuery({
    queryKey: [...servicesKey, "detail", id],
    queryFn: () => categorySerice.getById(id!),
    enabled: Boolean(id),
  });
};
