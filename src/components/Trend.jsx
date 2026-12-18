import React from 'react'

const Trend = () => {
    const trend = [
        {
            id: 1,
            img: '/assets/Trend-1.png',
            location: 'Manggarai Barat',
            name: 'Flores Road Trip 3D2N',
            day: '3 Days',
            price: 'Rp 6.705.000 /orang',
        },
        {
            id: 2,
            img: '/assets/Trend-2.png',
            location: 'Bogor',
            name: 'Forrester Glamping Co Bogor',
            day: '1 Days',
            price: 'Rp 1.205.000 /malam',
        },
        {
            id: 3,
            img: '/assets/Trend-3.png',
            location: 'Jakarta',
            name: 'Paket Tiket Pesawat Jakarta Bali',
            day: '',
            price: 'Rp 605.000 /person',
        },
        {
            id: 4,
            img: '/assets/Trend-4.png',
            location: 'Kota Semarang',
            name: 'Desa Wisata Kandri',
            day: '14 Days',
            price: 'Rp 1.400.000 /person',
        },
    ]
    return (
        <div className='my-[105px]' id='Product'>
            <div className='mb-10'>
                <h1 className='text-cText font-roboto font-medium text-4xl'>Popular Destinations</h1>
                <p className='text-cText/80 font-roboto font-normal text-lg mt-3'>Vacations to make your experience enjoyable in Indonesia!</p>
            </div>
            <div className='flex items-start gap-[31px]'>
                {trend.map(({id, img, location, name, day, price}) => (
                    <div key={id} className='rounded-md bg-card overflow-x-hidden min-h-[300px] cardHover transition-all duration-300 ease-in-out cursor-pointer'>
                        <div>
                            <img src={img} className='mt-[8px]' />
                        </div>
                        <div className='p-4'>
                            <p className='text-cText/80 font-poppins font-normal text-[8px] mb-2'>{location}</p>
                            <h1 className='text-cText font-poppins font-semibold text-xs mb-1'>{name}</h1>
                            <p className='text-cText/80 font-poppins font-normal text-[10px] mb-4'>{day}</p>
                            <p className='text-primary text-xs font-poppins font-normal'>{price}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Trend
