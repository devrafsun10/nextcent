
import banner from '../../assets/banner.png'

const Banner = () => {
  return (
  
    
    <div className='p-8 md:py-24 bg-[#F5F7FA]'>
      <div className=' container flex justify-between items-center '>
        <div>
            <h1 className='font-primary font-semibold text-[25px]  md:text-[64px] text-[#4D4D4D] md:w-164.25 mb-4 '>Lessons and insights 
                <span className='block text-[#4CAF4F]'>from 8 years</span>
            </h1>
            <p className='font-primary font-normal text:[12px] md:text-[16px] text-[#717171] mb-7'>Where to grow your business as a photographer: site or social media?</p>
             <button className='px-[20px] py-[10px] font-primary font-medium text-[14px] text-white bg-[#4CAF4F] hover:bg-transparent hover:text-[#4CAF4F]  border hover:border-[#4CAF4F] transition-colors duration-300 rounded-[10px] cursor-pointer'>Register</button>
        </div>
        <div>
          <img src={banner} alt="banner" />
        </div>
    </div>
    </div>
  )
}

export default Banner