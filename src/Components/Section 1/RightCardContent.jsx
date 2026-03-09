
const RightCardContent = (props) => {
    return (
        <div className='absolute top-0 left-0 h-full w-full p-8 flex justify-between flex-col'>
            <h2 style={{ backgroundColor: props.color }} className='bg-white  text-2xl font-semibold h-10 w-10 opacity-80 rounded-full flex items-center justify-center '>{props.id + 1}</h2>
            <div>
                <div>
                    <p className='text-lg mb-14 leading-relaxed text-shadow-2xs text-gray-300'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae dignissimos iusto, suscipit voluptas exercitationem sapiente.</p>
                    <div className='flex justify-between'>
                        <button style={{ backgroundColor: props.color }} className='  text-white p-2 rounded-full px-8 py-2 font-medium '>{props.tag}</button>
                        <button style={{ backgroundColor: props.color }} className=' text-white p-2 rounded-full px-3 py-2 font-medium'><i class="ri-arrow-right-line"></i></button>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent