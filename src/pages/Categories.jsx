import { Link } from 'react-router-dom'
import { CategoryCardsContainer } from '../components/categories/category-cards-container'

function Categories() {
  return (
    <main className='flex flex-col items-center'>
      <div className='w-full max-w-[1200px] flex justify-end items-center py-4 px-6'>
        <div className='flex gap-4'>
          <Link to="/login" className='text-Rose-900 font-semibold hover:text-Red'>Login</Link>
          <Link to="/register" className='text-Rose-900 font-semibold hover:text-Red'>Register</Link>
        </div>
      </div>
      <section className='my-6 px-6'>
        <h1 className='text-[2.5rem] font-bold mb-[30px]'>Our Menu</h1>
        <div className='desktop:flex desktop:gap-8 desktop:items-start'>
          <CategoryCardsContainer />
        </div>
      </section>
    </main>
  )
}

export default Categories
