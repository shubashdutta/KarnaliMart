import { getRequest } from "../lib/axisoSetup";

export const categorySerice = {
  getAll: () => getRequest("category", { credentials: "omit" }),
  getById: (id: string) =>
    getRequest(`/category/${id}`, { credentials: "omit" }),
};
