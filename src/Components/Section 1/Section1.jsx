import Navbar from './navbar'
import Page1Content from './Page1Content'

const section1 = (props) => {
    return (
        <div id='section1' className='h-full w-full '>
            <Navbar />
            <Page1Content user={props.user} />
        </div>
    )
}

export default section1