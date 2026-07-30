import { useEffect, useRef, useState } from 'react'
import type { DropdownOption } from '@app-types/DropdownOption'
import { useSearchParams } from 'react-router-dom'

import useDebouncedValue from '../useDebouncedValue/useDebouncedValue'
import useProductCategories from '../useProductCategories/useProductCategories'

const ALL_CATEGORIES_OPTION: DropdownOption = { label: 'All Categories', value: 'all' }

const useWorkingListFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const search = searchParams.get('search') ?? ''
  const category = searchParams.get('category') ?? 'all'
  const page = Number(searchParams.get('page')) || 1

  const [searchInput, setSearchInput] = useState(search)
  const debouncedSearch = useDebouncedValue(searchInput, 400)
  const isFirstSearchSync = useRef(true)

  useEffect(() => {
    if (isFirstSearchSync.current) {
      isFirstSearchSync.current = false
      return
    }

    if (debouncedSearch === search) return

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (debouncedSearch) {
          next.set('search', debouncedSearch)
        } else {
          next.delete('search')
        }
        next.set('page', '1')
        return next
      },
      { replace: true },
    )
  }, [debouncedSearch, search, setSearchParams])

  const { data: categories } = useProductCategories()

  const categoryOptions: DropdownOption[] = [
    ALL_CATEGORIES_OPTION,
    ...(categories ?? []).map((item) => ({ label: item.name, value: item.slug })),
  ]

  const selectedCategory =
    categoryOptions.find((option) => option.value === category) ?? ALL_CATEGORIES_OPTION

  const setCategory = (option: DropdownOption) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (option.value === 'all') {
        next.delete('category')
      } else {
        next.set('category', option.value)
      }
      next.set('page', '1')
      return next
    })
  }

  const setPage = (nextPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.set('page', String(nextPage))
      return next
    })
  }

  return {
    search,
    category,
    page,
    searchInput,
    setSearchInput,
    categoryOptions,
    selectedCategory,
    setCategory,
    setPage,
  }
}

export default useWorkingListFilters
