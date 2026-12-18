import React from 'react'

const Section = () => {
    const sectionCard = [
        {
            img: '/assets/Section-plane.png',
            title: 'Flight Ticket',
            des: 'Vitae donec pellentesque a aliquam et ultricies auctor. '
        },
        {
            img: '/assets/Section-building.png',
            title: 'Accomodation',
            des: 'Vitae donec pellentesque a aliquam et ultricies auctor.  '
        },
        {
            img: '/assets/Section-suitcase.png',
            title: 'Packaged Tour',
            des: 'Vitae donec pellentesque a aliquam et ultricies auctor. '
        }
    ]

    return (
        <div className='flex items-center gap-15'>
            <div className='max-w-[50%] flex-1'>
                <img src="/assets/Section-img.png" alt="" />
            </div>
            <div className='max-w-[50%] '>
                <div>
                    <h1 className='text-cText font-semibold font-poppins text-[36px]'>Why Choose Us</h1>
                    <p className='text-cText font-normal font-poppins text-sm'>Enjoy different experiences in every place you visit and <br /> discover new and affordable adventures of course.</p>
                </div>
                <div>
                    {
                        sectionCard.map( ({img, title, des}, i) => (
                            <div key={i} className='flex my-2.5 p-5 rounded-lg items-center cursor-pointer hover:shadow-2xl transition-all duration-100 '>
                                <div className='w-20'>
                                    <img src={img} />
                                </div>
                                <div>
                                    <h1 className='font-poppins font-semibold text-[20px]'>{title}</h1>
                                    <p className='font-roboto font-normal text-[16px]'>{des}</p>
                                </div>

                            </div>
                        ))
                    }
                </div>
                <div className='flex items-center mt-5'>
                    <h1 className='font-poppins font-semibold text-[20px]'>Another Product</h1>
                    <img src="/assets/Section-arrow.png" className='w-10' />
                </div>
            </div>
        </div>
    )
}

export default Section
