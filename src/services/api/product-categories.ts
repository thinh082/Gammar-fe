import { request } from "@/services/api/client";
import type { ProductCategoryResponse } from "@/shared/types/api";

let productCategoriesRequest: Promise<ProductCategoryResponse[]> | null = null;

export function getProductCategories() {
  if (productCategoriesRequest) {
    return productCategoriesRequest;
  }

  productCategoriesRequest = request<ProductCategoryResponse[]>("/api/productcategories").finally(() => {
    productCategoriesRequest = null;
  });

  return productCategoriesRequest;
}
