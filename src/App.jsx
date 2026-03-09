import React from 'react'
import Section1 from './Components/Section 1/section1'
import Section2 from './Components/Section 2/section2'

const user = [
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
    color: 'royalblue',
    intro: '',
    tag: 'Satisfied',

  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1661726797226-2ba40a281fbd?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    color: '#FF6347',
    intro: '',
    tag: 'Underserved',

  },
  {
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    color: 'lightseagreen',
    intro: '',
    tag: 'Underbanked',

  },
  {
    img: 'https://images.unsplash.com/flagged/photo-1573603867003-89f5fd7a7576?q=80&w=446&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    color: 'lightcoral',
    intro: '',
    tag: 'Unbanked',

  }
]

const App = () => {
  return (
    <div>
      <Section1 user={user} />
      <Section2 />
    </div>
  )
}

export default App