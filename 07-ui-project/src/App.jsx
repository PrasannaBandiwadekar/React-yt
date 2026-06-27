import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
const App = () => {

  const users=[
    {
      img:'https://plus.unsplash.com/premium_photo-1661515449711-ace459054f78?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'ipsum dolor sit amet consectetur adipisicing elit. Voluptas, volupt',
      color:'royalblue',
      tag: 'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1772301685774-a4f0e81e032e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color:'lightseagreen',
      intro: 'lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.',
      tag: 'Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1715145036637-ffa5d164e195?q=80&w=695&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color:'orange',
      intro: 'lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.',
      tag: 'Underbanked'
    },
    {
      img: 'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      color:'pink',
      intro: 'lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.',
      tag: 'Underwear'
    },
    {
      img:'https://images.unsplash.com/photo-1748785826435-83c5062a5737?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.',
      color:'black',
      tag:'Average'
    }
  ]

  return (
    <div>
      <Section1 user={users}/>
      <Section2 />
    </div>
  )
}

export default App
