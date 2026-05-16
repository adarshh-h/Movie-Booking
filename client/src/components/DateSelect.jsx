import React, { useState } from 'react'
import BlurCircle from './BlurCircle'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

function DateSelect({ dateTime, id }) {

    const navigate = useNavigate()
    const [selected, setSelected] = useState(null);

    const onBookHandler = () => {
        if (!selected) {
            return toast('Please select a date')
        }
        navigate(`/movies/${id}/${selected}`)
        scrollTo(0, 0)
    }

    return (
        <div id='dateSelect' className='pt-30'>
            <div className='relative flex flex-col md:flex-row items-center justify-between gap-10 p-8 rounded-2xl bg-primary/10 border border-primary/20 overflow-hidden'>

                <BlurCircle top='-100px' left='-100px' />
                <BlurCircle bottom='-100px' right='-100px' />

                {/* Left Section */}
                <div className='w-full md:w-auto z-10'>
                    <p className='text-xl font-semibold mb-6'>
                        Choose Date
                    </p>

                    <div className='flex items-center gap-4'>

                        <button className='hidden md:flex items-center justify-center'>
                            <ChevronLeftIcon width={28} />
                        </button>

                        <div className='flex items-center gap-3 overflow-x-auto no-scrollbar pb-2'>

                            {Object.keys(dateTime).map((date) => (

                                <button
                                    key={date}
                                    onClick={() => setSelected(date)}
                                    className={`flex flex-col items-center justify-center min-w-16 h-16 rounded-xl transition-all duration-200 cursor-pointer border
                                    
                                    ${selected === date
                                            ? 'bg-primary text-white border-primary scale-105'
                                            : 'border-primary/50 hover:border-primary'
                                        }`}
                                >

                                    <span className='text-base font-semibold'>
                                        {new Date(date).getDate()}
                                    </span>

                                    <span className='text-xs'>
                                        {new Date(date).toLocaleDateString(
                                            'en-US',
                                            { month: 'short' }
                                        )}
                                    </span>

                                </button>
                            ))}

                        </div>

                        <button className='hidden md:flex items-center justify-center'>
                            <ChevronRightIcon width={28} />
                        </button>

                    </div>
                </div>

                {/* Right Section */}
                <div className='z-10'>
                    <button
                        onClick={onBookHandler}
                        className='bg-primary text-white px-10 py-3 rounded-xl font-medium hover:bg-primary/90 transition-all cursor-pointer active:scale-95'
                    >
                        Book Now
                    </button>
                </div>

            </div>
        </div>
    )

}

export default DateSelect