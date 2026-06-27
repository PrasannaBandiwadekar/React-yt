import React, { useState } from 'react'

const App = () => {
  const [num, setNum] = useState(0)
  function inc(){
    setNum(num + 1);
  }
  function dec(){
    setNum(num - 1);
  }
  function incBy5(){
    setNum(num + 5);
  }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={inc}>increase</button>
      <button onClick={dec}>decrease</button>
      <button onClick={incBy5}>Increase by 5</button>
    </div>
  )
}

export default App

























// import React,{useState} from 'react'

// const App = () => {
//   const [num, setNum] = useState(10)
//   return (
//     <div>
//       <h1>Value of num is {num}</h1>
//       <button onClick={() => setNum(num + 1)}>Click</button>
//     </div>
//   )
// }

// export default App
