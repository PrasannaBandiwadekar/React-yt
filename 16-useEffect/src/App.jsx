import React, { useEffect, useState } from 'react'

const App = () => {

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function aChanging(){
    console.log('A is changing');
  }
  function bChanging(){
    console.log('B is changing');
  }

  useEffect(function(){
    aChanging()
  },[a])

  useEffect(function(){
    bChanging()
  },[b])

  return (
    <div>
      <h1>A {a}</h1>
      <h1>B {b}</h1>
      <button onClick={()=>setA(a+1)}>click me</button>
      <button onClick={()=>setB(b-1)}>click me</button>
    </div>
  )
}

export default App


// import React, { useEffect, useState } from 'react'

// const App = () => {

//   const [num, setNum] = useState(0)
//   const [num2, setNum2] = useState(100)

//   useEffect(function(){
//     console.log('use effect is running')
//   },[num])
//   return (
//     <div>
//       <h1>num {num}</h1>
//       <h1>num2 {num2}</h1>
//       <button onClick={()=>setNum(num+1)}
//       onDoubleClick={()=>setNum2(num2+10)} >click me</button>
//     </div>
//   )
// }

// export default App
