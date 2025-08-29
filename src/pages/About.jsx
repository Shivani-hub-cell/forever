import React from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import NewsLetterBox from '../components/NewsLetterBox';

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
          <Title text1={'ABOUT'} text2={'US'}/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
          <img className='w-full md:max-w-[450px]' src={assets.about_img} alt=''/>
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>E-commerce is one of the fastest-growing industries right now. One key strategy to succeed in this industry is to make the process credible and seamless for your potential consumers. This means giving your 
          consumers the most accurate idea of what your products have to offer through their screens. This is where your 'product-description' comes into play.</p>
          <p>Product-descriptions are crucial for successful e-commerce marketing. It helps you provide your customer with specific details of the product and interact with them more meaningfully.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our e-commerce platform is designed with you in mind. We eliminate the hassle of endless scrolling by utilizing advanced algorithms that match products to your unique preferences. With an engaging interface and streamlined navigation, shopping becomes not just easier but also a more enjoyable experience.</p>
          </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
           <div className='border px-10 md:px-16 py-8 sm:py-8 sm:py-20 flex flex-col gap-5'>
           <b>Quantity Assurancr:</b>
           <p className='text-gray-600'>We believe in tailoring the shopping experience to fit each individual making everyone feel understood.</p>
           </div>

           <div className='border px-10 md:px-16 py-8 sm:py-8 sm:py-20 flex flex-col gap-5'>
           <b>Convenience:</b>
           <p className='text-gray-600'>We believe in tailoring the shopping experience to fit each individual making everyone feel understood.</p>
           </div>

           <div className='border px-10 md:px-16 py-8 sm:py-8 sm:py-20 flex flex-col gap-5'>
           <b>Exceptional Customer Service:</b>
           <p className='text-gray-600'>We believe in tailoring the shopping experience to fit each individual making everyone feel understood.</p>
           </div>
      </div>
      <NewsLetterBox/>
    </div>
  );
}

export default About;
