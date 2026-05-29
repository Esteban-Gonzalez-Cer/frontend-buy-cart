import { Link } from 'react-router-dom'

export const RegisterForm = () => {
    return (
        <div className='bg-Rose-50 p-8 rounded-2xl w-full max-w-[400px] shadow-sm'>
            <h2 className='text-Red font-bold text-[2rem] mb-6'>Create Account</h2>
            <form className='flex flex-col gap-4'>
                <div className='flex flex-col gap-1'>
                    <label className='text-Rose-900 font-semibold text-sm' htmlFor="name">Full Name</label>
                    <input className='border border-Rose-300 rounded-lg p-3 outline-none focus:border-Red text-Rose-900' type="text" id="name" placeholder='Enter your full name' />
                </div>
                <div className='flex flex-col gap-1'>
                    <label className='text-Rose-900 font-semibold text-sm' htmlFor="email">Email</label>
                    <input className='border border-Rose-300 rounded-lg p-3 outline-none focus:border-Red text-Rose-900' type="email" id="email" placeholder='Enter your email' />
                </div>
                <div className='flex flex-col gap-1'>
                    <label className='text-Rose-900 font-semibold text-sm' htmlFor="password">Password</label>
                    <input className='border border-Rose-300 rounded-lg p-3 outline-none focus:border-Red text-Rose-900' type="password" id="password" placeholder='Create a password' />
                </div>
                <button className='bg-Red text-white font-semibold rounded-full p-3 mt-4 hover:bg-Rose-900 transition-colors' type="button">Register</button>
            </form>
            <p className='text-Rose-500 text-sm mt-6 text-center'>
                Already have an account? <Link to="/login" className='text-Red font-semibold hover:underline'>Login here</Link>
            </p>
        </div>
    )
}
