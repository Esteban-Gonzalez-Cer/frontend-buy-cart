import { CategoryCard } from './category-card'

const categories = [
  {
    name: 'Desserts',
    image: '/assets/images/image-waffle-desktop.jpg',
    path: '/products'
  },
  {
    name: 'Main Courses',
    image: '/assets/images/image-baklava-desktop.jpg',
    path: '/products'
  },
  {
    name: 'Drinks',
    image: '/assets/images/image-brownie-desktop.jpg',
    path: '/products'
  }
]

export const CategoryCardsContainer = () => {
  return (
    <div className='grid md:grid-cols-3 gap-6 mb-6 w-[327px] md:w-[1000px]'>
      {
        categories.map(category => <CategoryCard key={category.name} {...category} />)
      }
    </div>
  )
}
