import { useState } from 'react'
import Search from '@components/Search/Search'
import Dropdown from '@components/Dropdown/Dropdown'
import type { DropdownOption } from '@app-types/DropdownOption'

import './WorkingList.scss'
import WorkingListTable from '@components/WorkingListTable/WorkingListTable'
import type { Product } from '@app-types/Product'

const options: DropdownOption[] = [
  { label: 'All Categories', value: 'all' },
  { label: 'Electronics', value: 'electronics' },
  { label: 'Groceries', value: 'groceries' },
  { label: 'Apparel', value: 'apparel' },
]

const mockItems: Product[] = [
  {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    description:
      'The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.',
    category: 'beauty',
    price: 9.99,
    discountPercentage: 7.17,
    rating: 4.94,
    stock: 5,
    tags: ['beauty', 'mascara'],
    brand: 'Essence',
    sku: 'RCH45Q1A',
    weight: 2,
    dimensions: { width: 23.17, height: 14.43, depth: 28.01 },
    warrantyInformation: '1 month warranty',
    shippingInformation: 'Ships in 1 month',
    availabilityStatus: 'Low Stock',
    reviews: [
      {
        rating: 2,
        comment: 'Very unhappy with my purchase!',
        date: '2024-05-23T08:56:21.618Z',
        reviewerName: 'John Doe',
        reviewerEmail: 'john.doe@x.dummyjson.com',
      },
      {
        rating: 2,
        comment: 'Not as described!',
        date: '2024-05-23T08:56:21.618Z',
        reviewerName: 'Nolan Gonzalez',
        reviewerEmail: 'nolan.gonzalez@x.dummyjson.com',
      },
      {
        rating: 5,
        comment: 'Very satisfied!',
        date: '2024-05-23T08:56:21.618Z',
        reviewerName: 'Scarlett Wright',
        reviewerEmail: 'scarlett.wright@x.dummyjson.com',
      },
    ],
    returnPolicy: '30 days return policy',
    minimumOrderQuantity: 24,
    meta: {
      createdAt: '2024-05-23T08:56:21.618Z',
      updatedAt: '2024-05-23T08:56:21.618Z',
      barcode: '9164035109868',
      qrCode: 'https://picsum.photos/seed/qr-1/100/100',
    },
    thumbnail: 'https://picsum.photos/seed/1/50/50',
    images: ['https://picsum.photos/seed/1/400/400'],
  },
  {
    id: 2,
    title: 'Eyeshadow Palette with Mirror',
    description:
      'The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it is convenient for on-the-go makeup application.',
    category: 'beauty',
    price: 19.99,
    discountPercentage: 5.5,
    rating: 3.28,
    stock: 3,
    tags: ['beauty', 'eyeshadow'],
    brand: 'Glamour Beauty',
    sku: 'GVDCJ7EX',
    weight: 4,
    dimensions: { width: 15.14, height: 3.4, depth: 17.3 },
    warrantyInformation: '1 week warranty',
    shippingInformation: 'Ships in 1 week',
    availabilityStatus: 'Low Stock',
    reviews: [
      {
        rating: 4,
        comment: 'Great product!',
        date: '2024-05-23T08:56:21.618Z',
        reviewerName: 'Eleanor Collins',
        reviewerEmail: 'eleanor.collins@x.dummyjson.com',
      },
      {
        rating: 3,
        comment: 'Would not recommend!',
        date: '2024-05-23T08:56:21.618Z',
        reviewerName: 'Lucas Gordon',
        reviewerEmail: 'lucas.gordon@x.dummyjson.com',
      },
    ],
    returnPolicy: '30 days return policy',
    minimumOrderQuantity: 20,
    meta: {
      createdAt: '2024-05-23T08:56:21.618Z',
      updatedAt: '2024-05-23T08:56:21.618Z',
      barcode: '2817839095220',
      qrCode: 'https://picsum.photos/seed/qr-2/100/100',
    },
    thumbnail: 'https://picsum.photos/seed/2/50/50',
    images: ['https://picsum.photos/seed/2/400/400'],
  },
]

const WorkingList = () => {
  const [selectedCategory, setSelectedCategory] = useState<DropdownOption | null>(null)

  return (
    <section className="wl">
      <header className="wl-header">
        <div className="wl-header__text">
          <h2 className="wl-header__heading">Working List</h2>
          <p className="wl-header__description">
            Review and manage low stock inventory across all categories.
          </p>
        </div>
        <div className="wl-header__counter">
          <span className="wl-header__counter-label">Items running out on page: 8</span>
        </div>
      </header>

      <div className="wl-toolbar">
        <Search />

        <div className="wl-toolbar__divider" />

        <div className="wl-toolbar__dropdown">
          <Dropdown
            label="All Categories"
            options={options}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>
      </div>

      <WorkingListTable data={mockItems} />
    </section>
  )
}

export default WorkingList
