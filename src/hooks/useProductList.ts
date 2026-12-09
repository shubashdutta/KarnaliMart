import { useQuery } from "@tanstack/react-query";
import { newProductService } from "../services/newProduct.Sevice";

const productKey = ["product"];

export const useGetProductList = (isFlashSale?: boolean) => {
  return useQuery({
    queryKey: [...productKey, "list", { isFlashSale }],
    queryFn: () => newProductService.getAllProduct(isFlashSale),
    retry: false,
  });
};

export const useGetProductById = (id?: string) => {
  return useQuery({
    queryKey: [...productKey, id],
    queryFn: () => newProductService.getById(id!),
    enabled: Boolean(id),
    retry: false,
  });
};
