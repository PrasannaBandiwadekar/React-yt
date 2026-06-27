import React from 'react'

const App = () => {
  // localStorage.setItem('age',18)
  // const age = localStorage.getItem('age');
  // console.log(age);
  // localStorage.removeItem('age')


  const user={
    username:"zhangsan",
    age:18,
    city:"beijing"
  }
  localStorage.setItem('user',JSON.stringify(user))



  return (
    <div>
      App
    </div>
  )
}

export default App
