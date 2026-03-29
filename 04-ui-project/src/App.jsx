import React from 'react'
import Section1 from './components/Section 1/Section1'
import Section2 from './components/Section 2/Section2'

const App = () => {
  const user=[
    {
      img: 'https://images.unsplash.com/photo-1587614298171-a223667e51c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'Prime Customers, that have access to bank credit card and are satisfied with the current product',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1555421689-43cad7100750?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Prime Customers, that have access to bank credit card and are satisfied with the current product',
      tag:'Undeserved'
    },
    {
      img:'https://images.unsplash.com/photo-1752170080627-0324ede1ddf2?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'Prime Customers, that have access to bank credit card and are satisfied with the current product',
      tag:'Underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'Prime Customers, that have access to bank credit card and are satisfied with the current product',
      tag:'Unserved'
    },
    {
      img:'https://images.unsplash.com/photo-1769069919886-42b327098e41?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzl8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
      intro:'Prime Customers, that have access to bank credit card and are satisfied with the current product',
      tag:'Unserved'
    }

  ]
  return (
    <div>
      <Section1 users={user} />
      <Section2 />
    </div>
  )
}

export default App