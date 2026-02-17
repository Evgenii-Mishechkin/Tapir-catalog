export interface Product {
  id: number
  name: string
  price: number
  image?: string
  [key: string]: unknown
}

export interface ProductsResponse {
  products?: Product[]
  data?: Product[]
  total?: number
  totalPages?: number
  currentPage?: number
  page?: number
  limit?: number
  hasMore?: boolean
}
