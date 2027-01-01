import { Link } from 'react-router-dom'
import Layout from '../components/layouts/Layout'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'
import ProductImg from "../assets/product1.png";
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
            <div className='shadow-lg rounde-md px-6 py-5 border-gray-100'>
               <h2 className='text-2xl font-semibold pb-3 border-b border-gray-200 mb-3'>Billing Details</h2>
            <form className='space-y-3'>
              <div>
                <input
                      placeholder='Name' 
                      type='text' className='border border-gray-200 px-3 py-3 w-full rounded-md'/>
              </div>
              <div className='grid grid-cols-2 gap-3'>
                <div>
                <input
                      placeholder='Email' 
                      type='text' className='border border-gray-200 px-3 py-3 w-full rounded-md'/>
                      </div>
                      <div>
                      <input
                      placeholder='phone number' 
                      type='text' className='border border-gray-200 px-3 py-3 w-full rounded-md'/>
                      </div>
              </div>
              <div>
                <textarea 
                placeholder='address'
                className='border border-gray-200 px-3 py-3 w-full rounded-md'
                rows={3}
                >

                </textarea>
                <div className='grid grid-cols-2 gap-3'>
                <div>
                <input
                      placeholder='State' 
                      type='text' className='border border-gray-200 px-3 py-3 w-full rounded-md'/>
                      </div>
                      <div>
                      <input
                      placeholder='City' 
                      type='text' className='border border-gray-200 px-3 py-3 w-full rounded-md'/>
                      </div>
                      </div>
              </div>
              <div>
                <input
                      placeholder='Zipcode' 
                      type='text' className='border border-gray-200 px-3 py-3 w-full rounded-md'/>
              </div>
            </form>

            </div>
          </div>

          {/*Cart Summary */}
          <div className='col col-span-4'>
            <div className='rounded-md bg-gray-50 p-5 shadow-md mb-3'>
          <h2 className='text-2xl text-gray-800font-semibold pb-3 border-b border-gray-200 mb-3'>Order Summary</h2>
          <div className='grid grid-cols-12 gap-5 mb-3'>
            {/*Iamge */}
            <div className='col-span-1'>
              <img src={ProductImg} className="w-full rounded-md bg-slate-50" alt='' />

            </div>

            {/*title, size, qty */}
           
            <div className='col-span-8'>
             {/* Title */}
             <h3 className='text-gray-700 text-sm font-semibold'>
              Nice white jacket for women
             </h3>
             <div className='flex space-x-5 text-sm'>
              <div className='text-gray-600'>Size:<span 
              className='text-gray-800' >L</span></div>
              <div className='text-gray-600'>Qty:<span 
              className='text-gray-800'>2</span></div>

             </div>
            </div>
            {/*price */}
            <div className='col-span-2 text-sm'>

            </div>
          </div>

           <div className='grid grid-cols-12 gap-5 mb-3'>
            {/*Iamge */}
            <div className='col-span-1'>
              <img src={ProductImg} className="w-full rounded-md bg-slate-50" alt='' />

            </div>

            {/*title, size, qty */}
           
            <div className='col-span-8'>
             {/* Title */}
             <h3 className='text-gray-700 text-sm font-semibold'>
              Nice white jacket for women
             </h3>
             <div className='flex space-x-5 text-sm'>
              <div className='text-gray-600'>Size:<span 
              className='text-gray-800' >L</span></div>
              <div className='text-gray-600'>Qty:<span 
              className='text-gray-800'>2</span></div>

             </div>
            </div>
            {/*price */}
            <div className='col-span-2 text-sm'>

            </div>
          </div>

          <div className='flex text-sm text-gray-800 justify-between'>
            <div className='text-gray-700'>Subtotal</div>
              <div>100</div>
          </div>
            </div>
            
          </div>
        </div>
    </div>
    </Layout>
  )
}

export default Checkout