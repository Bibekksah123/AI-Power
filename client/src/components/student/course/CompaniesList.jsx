import React from 'react'
import { assets } from '../../../assets/assets';

function CompaniesList() {
  return (
    <div className='pt-16'>
      <p className='text-gray-500 text-base'>Trusted by learners from</p>
      <div className='flex items-center flex-wrap justify-center gap-15 mt-5 md:mt-10'>
        <img src={assets.microsoft_logo} alt="company-logo" className='w-20 md:w-28'/>
        <img src={assets.walmart_logo} alt="company-logo" className='w-20 md:w-28'/>
        <img src={assets.adobe_logo} alt="company-logo" className='w-20 md:w-28'/>
        <img src={assets.accenture_logo} alt="company-logo" className='w-20 md:w-28'/>
        <img src={assets.paypal_logo} alt="company-logo" className='w-20 md:w-28'/>
      </div>
    </div>
  );
}

export default CompaniesList