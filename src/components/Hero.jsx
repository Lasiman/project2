import React from 'react'

const Hero = () => {
    return (
        <div className='flex items-center justify-between gap-2 px-20 pt-25' id='Hero'>
            <div className='max-w-[50%]'>
                <div className='mb-9'>
                    <h1 className='font-poppins font-extrabold text-cText text-5xl leading-[124.5%] mb-6'>Start your journey by one click, explore beautiful world!</h1>
                    <p className='font-poppins font-medium text-cText text-[16px] leading-[27px]'>Plan and book your perfect trip with expert advice, travel tips, destination information and inspiration from us!</p>
                </div>
                <div className='flex gap-6'>
                    <div>
                        <a href="" >
                            <img src="/assets/Playstore.png" alt="" className='max-h-10 cardHover transition-all duration-200 ease-out' />
                        </a>
                    </div>
                    <div >
                        <a href="">
                            <img src="/assets/AppStore.png" alt="" className='max-h-10 cardHover transition-all duration-200 ease-out'/>
                        </a>
                    </div>
                </div>
            </div>
            <div className='max-w-[50%]'>
                <img src="/assets/Hero.png" />
            </div>
        </div>
    )
}

export default Hero
