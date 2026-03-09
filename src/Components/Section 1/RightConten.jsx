import RightCard from './RightCard'

const RightConten = (props) => {
    return (
        <div id='right-content' className='h-full w-2/3 p-6 rounded-4xl overflow-x-auto flex flex-nowrap gap-5 '>
            {props.user.map(function (elem, idx) {
                return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} color={elem.color} />
            })}
        </div>
    )
}

export default RightConten 