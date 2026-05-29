import { Link } from 'react-router-dom'
import { CardsContainer } from '../components/products/cards-container'
import { Cart } from '../components/products/cart'
import { CartConfirmation } from '../components/products/cart-confirmation'

function Products() {
  return (
    <main className='flex flex-col items-center'>
      <div className='w-full max-w-[1200px] flex justify-between items-center py-4 px-6'>
        <Link to="/categories" className='text-Red font-semibold hover:underline'>&larr; Back to Categories</Link>
        <div className='flex gap-4'>
          <Link to="/login" className='text-Rose-900 font-semibold hover:text-Red'>Login</Link>
          <Link to="/register" className='text-Rose-900 font-semibold hover:text-Red'>Register</Link>
        </div>
      </div>
      <section className='my-6 px-6'>
        <h1 className='text-[2.5rem] font-bold mb-[30px]'>Desserts</h1>
        <div className='desktop:flex desktop:gap-8 desktop:items-start'>
          <CardsContainer />
          <Cart />
        </div>
      </section>
      {/* <CartConfirmation /> */}
    </main>
  )
}

export default Products
