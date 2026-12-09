import { apiRequest, getRequest } from "../lib/axisoSetup";

export const newProductService = {
  getAllProduct: async (isFlashSale?: boolean) => {
    const res: any = await getRequest("product/v2", {
      params: {
        isFlashSale: isFlashSale,
      },
    });
    return res;
  },

    getById: async (id: string) => {
    const res: any = await apiRequest.get(`product/${id}/v2`);
    return res;
  },
};
