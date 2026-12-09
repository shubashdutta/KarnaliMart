import { getRequest } from "../lib/axisoSetup";

export const categorySerice = {
  getAll: () => getRequest("category"),
  getById: (id: string) => getRequest(`/category/${id}`),
};
