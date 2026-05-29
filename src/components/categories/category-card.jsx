import { useNavigate } from 'react-router-dom'

export const CategoryCard = ({ name, image, path }) => {
  const navigate = useNavigate();

  return (
    <div 
      className='flex flex-col gap-4 cursor-pointer group'
      onClick={() => navigate(path)}
    >
      <div className='relative'>
        <picture>
          <img 
            className='rounded-xl w-full h-auto object-cover aspect-square transition-transform duration-300 group-hover:scale-[1.02] group-hover:ring-2 group-hover:ring-Red' 
            src={image} 
            alt={name} 
          />
        </picture>
      </div>
      <div className='flex flex-col'>
        <p className='text-Rose-900 font-bold text-xl'>{name}</p>
        <p className='text-Rose-500 font-semibold mt-1 hover:text-Red transition-colors'>Explore &rarr;</p>
      </div>
    </div>
  )
}
