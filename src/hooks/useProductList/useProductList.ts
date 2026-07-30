import type { Product } from '@app-types/Product'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import axios from 'axios'

const apiUrl = import.meta.env.VITE_API_URL

export interface ProductListResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export interface ProductListParams {
  search: string
  category: string
  page: number
  limit: number
}

const getProductList = async ({
  search,
  category,
  page,
  limit,
}: ProductListParams): Promise<ProductListResponse> => {
  const skip = (page - 1) * limit

  if (search && category !== 'all') {
    const response = await axios.get<ProductListResponse>(
      `${apiUrl}/products/category/${category}`,
      {
        params: {
          limit: 0,
        },
      },
    )

    const normalizedSearch = search.trim().toLowerCase()

    const filteredProducts = response.data.products.filter((product) => {
      const titleMatch = product.title.toLowerCase().includes(normalizedSearch)
      const descriptionMatch = product.description.toLowerCase().includes(normalizedSearch)
      return titleMatch || descriptionMatch
    })

    return {
      products: filteredProducts.slice(skip, skip + limit),
      total: filteredProducts.length,
      skip,
      limit,
    }
  }

  const endpoint = search
    ? `${apiUrl}/products/search`
    : category !== 'all'
      ? `${apiUrl}/products/category/${category}`
      : `${apiUrl}/products`

  const response = await axios.get<ProductListResponse>(endpoint, {
    params: {
      limit,
      skip,
      ...(search ? { q: search } : {}),
    },
  })

  return response.data
}

const useProductList = (params: ProductListParams) => {
  return useQuery({
    queryKey: ['productList', params],
    queryFn: () => getProductList(params),
    placeholderData: keepPreviousData,
  })
}

export default useProductList
