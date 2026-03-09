import React from 'react'
import LeftContent from './LeftContent'
import RightConten from './RightConten'

const Page1Content = (props) => {
    return (
        <div className='pb-16 pt-6 px-10 h-[90vh] flex gap-10 items-center '>
            <LeftContent />
            <RightConten user={props.user} />
        </div>
    )
}

export default Page1Content