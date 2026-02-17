import type { Product, ProductsResponse } from '~/types/api'

const API_BASE_URL = 'https://test-task-api.tapir.ws/products'
const DEFAULT_LIMIT = 10

function extractProducts(data: ProductsResponse | null): Product[] {
  if (!data) return []
  if (Array.isArray(data)) return data
  return data.products || data.data || []
}

function extractHasMore(data: ProductsResponse | null, limit: number): boolean {
  if (!data) return false
  if (Array.isArray(data)) return data.length >= limit
  return (data.currentPage || 1) < (data.totalPages || 1)
}

function buildApiUrl(page: number, limit: number): string {
  return `${API_BASE_URL}?page=${page}&limit=${limit}`
}


function processResponse(
  responseData: ProductsResponse,
  additionalProducts: Ref<Product[]>,
  limit: number
): boolean {
  let newProducts: Product[] = []
  let hasMoreValue = false

  if (Array.isArray(responseData)) {
    newProducts = responseData
    hasMoreValue = responseData.length >= limit
  } else if (responseData?.products) {
    newProducts = responseData.products
    hasMoreValue = (responseData.currentPage || 1) < (responseData.totalPages || 1)
  } else if (responseData?.data) {
    newProducts = responseData.data
    hasMoreValue = responseData.hasMore ?? false
  }

  additionalProducts.value = [...additionalProducts.value, ...newProducts]
  return hasMoreValue
}

export async function useProducts(limit: number = DEFAULT_LIMIT) {
  const STORAGE_KEY = `products-state-${limit}`
  
  const currentPage = ref(1)
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  
  const additionalProducts = ref<Product[]>([])

  const { data: initialData, error: initialError } = await useAsyncData<ProductsResponse | null>(
    `products-page-1-limit-${limit}`,
    () => $fetch<ProductsResponse | null>(buildApiUrl(1, limit)),
    {
      server: true,
      default: () => null,
    }
  )

  const initialProducts = ref<Product[]>([])
  const initialHasMore = ref(false)

  if (initialData.value) {
    initialProducts.value = extractProducts(initialData.value)
    initialHasMore.value = extractHasMore(initialData.value, limit)
  }

  watch(initialData, (newData) => {
    if (newData) {
      initialProducts.value = extractProducts(newData)
      initialHasMore.value = extractHasMore(newData, limit)
    } else {
      initialProducts.value = []
      initialHasMore.value = false
    }
  }, { immediate: true })

  const allProducts = computed(() => {
    return [...initialProducts.value, ...additionalProducts.value]
  })

  const loadedHasMore = ref<boolean | null>(null)

  const hasMore = computed(() => {
    if (loadedHasMore.value !== null) {
      return loadedHasMore.value
    }
    return initialHasMore.value
  })

  if (initialError.value) {
    error.value =
      typeof initialError.value === 'string'
        ? initialError.value
        : initialError.value.message || 'Ошибка загрузки'
  }

  const saveState = () => {
    if (import.meta.client) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        currentPage: currentPage.value,
        additionalProducts: additionalProducts.value,
        loadedHasMore: loadedHasMore.value,
      }))
    }
  }

  const restoreState = () => {
    if (import.meta.client) {
      const savedState = sessionStorage.getItem(STORAGE_KEY)
      if (savedState) {
        try {
          const savedData = JSON.parse(savedState)
          if (savedData.currentPage && savedData.currentPage > 1 && savedData.additionalProducts?.length > 0) {
            currentPage.value = savedData.currentPage
            additionalProducts.value = savedData.additionalProducts
            
            if (savedData.loadedHasMore !== undefined) {
              loadedHasMore.value = savedData.loadedHasMore
            }
          }
        } catch (e) {
          console.error('Ошибка восстановления состояния:', e)
        }
      }
    }
  }

  watch([currentPage, additionalProducts, loadedHasMore], () => {
    saveState()
  }, { deep: true })

  const loadMore = async (): Promise<void> => {
    if (isLoading.value) return

    isLoading.value = true
    error.value = null
    currentPage.value++

    try {
      const url = buildApiUrl(currentPage.value, limit)
      const responseData = await $fetch<ProductsResponse>(url)
      const hasMoreValue = processResponse(responseData, additionalProducts, limit)
      loadedHasMore.value = hasMoreValue
      saveState()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Произошла ошибка'
      currentPage.value--
    } finally {
      isLoading.value = false
    }
  }

  const retry = (): void => {
    error.value = null
    loadMore()
  }

  const showLoadMore = computed(() => {
    return hasMore.value || isLoading.value || error.value !== null
  })

  return {
    allProducts,
    hasMore,
    isLoading,
    error,
    showLoadMore,
    loadMore,
    retry,
    restoreState,
  }
}
