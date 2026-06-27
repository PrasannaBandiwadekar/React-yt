import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white text-xl font-bold rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
            <div>
                <p className='text-lg text-shadow-amber-50 leading-relaxed text-white mb-14'>{props.intro}</p>
                <div className='flex justify-between'>
                    <button style={{ backgroundColor: props.color }} className='text-white font-semibold px-8 py-2 rounded-full text-lg '> 
                        {props.tag}
                    </button>
                    <button style={{ backgroundColor: props.color }}className=' text-white font-semibold px-5 py-2 rounded-full text-lg'><i class="ri-arrow-right-line"></i>
                    </button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent
