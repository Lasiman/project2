import React, { useEffect, useState } from 'react'

const Nav = () => {
    const [scroll, setScroll] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScroll( window.scrollY > 10)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    console.log(scroll)

    return (
        <div className={`w-full flex justify-between items-center py-[25px] fixed top-0 transition-all duration-500 px-20 z-50 ${scroll ? 'bg-white/30 backdrop-blur-md shadow-md' : 'bg-transparent'} `}>
            <a className='font-roboto font-bold text-[36px] text-primary cursor-pointer hover:scale-110 transition-all duration-150' href='#Hero'>Treveling!</a>
            <div className='flex items-center gap-49'>
                <ul className='flex items-center gap-20 text-cText text-[16px]  font-medium'>
                    <li className='hover:scale-105 hover:font-bold transition-all duration-200'>
                        <a href="#Product">Product</a>
                    </li>
                    <li className='hover:scale-105 hover:font-bold transition-all duration-200'>
                        <a href="">Contact Us</a>
                    </li>
                    <li className='hover:scale-105 hover:font-bold transition-all duration-200'>
                        <a href="#Footer">About Us</a>
                    </li>
                </ul>
                <div className='text-white bg-orange rounded-md py-3 px-8 cursor-pointer font-semibold hover:bg-orange/90 hover:shadow-md hover:scale-105 transition-all duration-100 ease-in'>
                    Sign Up
                </div>
            </div>
        </div>
    )
}

export default Nav
