import { Link } from 'react-router-dom'
import Layout from '../components/layouts/Layout'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'
const Checkout = () => {
  return (
    <Layout>
{/* breadcrum */}
    <div className="max-w-360 lg:px-8 px-5 mx-auto py-5">
      <div className="flex gap-x-1 items-center text-sm">
        <Link>Home</Link>
        <MdOutlineKeyboardArrowRight/>
        <Link className="font-bold">Checkout</Link>
      </div>
    </div>

     {/*Title */}
     <div className="max-w-360 lg:px-8 px-5 mx-auto pb-5">
      <div className="flex text-4xl text-green-400">
        Checkout
      </div>
    </div>

    {/*Title */}
     <div className="max-w-360 lg:px-8 px-5 mx-auto pb-5">
        <div className='grid grid-cols-12 gap-5'>

          {/*Billing Form */}
          <div className='col-span-8'>
            <div className='shadow-lg'>
               <h2 className='text-2xl font-semibold pb-3 border-b border-gray-200 mb-3'>Billing Details</h2>
            <form></form>

            </div>
            <h2 className='text-2xl font-semibold pb-3 border-b border-gray-200 mb-3'>Billing Details</h2>
            <form></form>
          </div>

          {/*Cart Summary */}
          <div className='col col-span-4'>
            
          </div>
        </div>
    </div>
    </Layout>
  )
}

export default Checkout