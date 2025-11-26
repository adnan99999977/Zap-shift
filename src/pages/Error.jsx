import { Link } from 'react-router'
import image from '../assets/brands/error.png'
const Error = () => {
  return (
    <div className='flex items-center justify-center mt-15'>
       <div >
         <img src={image} alt="" />
        <div className='text-center'>
            <Link className=' bg-primary font-semibold rounded-lg hover:outline-2 outline-primary hover:bg-white transition-all duration-300 cursor-pointer items-center p-4'>Back to Home</Link>
        </div>
       </div>
    </div>
  )
}

export default Error