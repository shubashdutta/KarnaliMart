import { apiRequest, getRequest } from "../lib/axisoSetup";

export const newProductService = {
  getAllProduct: async (isFlashSale?: boolean) => {
    const res: any = await getRequest("product/v2", {
      credentials: "omit",
      params: {
        ...(isFlashSale !== undefined ? { isFlashSale } : {}),
      },
    });
    return res;
  },

  getById: async (id: string) => {
    const res: any = await getRequest(`product/${id}/v2`, {
      credentials: "omit",
    });
    return res;
  },
};
