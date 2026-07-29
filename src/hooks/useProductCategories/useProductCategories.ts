import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

const apiUrl = import.meta.env.VITE_API_URL

export interface ProductCategory {
  slug: string
  name: string
  url: string
}

const getProductCategories = async (): Promise<ProductCategory[]> => {
  const response = await axios.get<ProductCategory[]>(`${apiUrl}/products/categories`)
  return response.data
}

const useProductCategories = () => {
  return useQuery({
    queryKey: ['productCategories'],
    queryFn: getProductCategories,
  })
}

export default useProductCategories
