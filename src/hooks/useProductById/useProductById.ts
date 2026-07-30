import type { Product } from '@app-types/Product'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

const useProductById = (id: number) => {
  return useQuery<Product, Error>({
    queryKey: ['product', id],
    queryFn: () => getProductById(id),
    enabled: !!id,
  })
}

const getProductById = async (id: number): Promise<Product> => {
  const baseUrl = import.meta.env.VITE_API_URL

  const url = `${baseUrl}/products/${id}`

  const response = await axios.get<Product>(url)
  return response.data
}

export default useProductById
