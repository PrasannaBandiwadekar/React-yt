import React,{useState} from 'react'

const App = () => {
  const [num, setNum] = useState([10,20,30])

  const btnClicked =() =>{
    const newNum=[...num]
    newNum.push(99)
    setNum(newNum)
  }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App




// import React,{useState} from 'react'

// const App = () => {
//   const [num, setNum] = useState({user:'John',age:30})

//   const btnClicked =() =>{
//     const newNum={...num};
//     newNum.user='Smith';
//     newNum.age=20;
//     setNum(newNum)
//     console.log(num)

//   }
//   return (
//     <div>
//       <h1>{num.user}, Age: {num.age}</h1>
//       <button onClick={btnClicked}>Click</button>
//     </div>
//   )
// }

// export default App


// import React,{useState} from 'react'

// const App = () => {
//   const [num, setNum] = useState({user:'John',age:30})

//   const btnClicked =() =>{
//     setNum({...num, age:20})
//     console.log(num)
//   }
//   return (
//     <div>
//       <h1>{num.user}, Age: {num.age}</h1>
//       <button onClick={btnClicked}>Click</button>
//     </div>
//   )
// }

// export default App




// import React,{useState} from 'react'

// const App = () => {
//   const [num, setNum] = useState(10)

//   const btnClicked =() =>{
//     setNum(20)
//     console.log(num)
//   }
//   return (
//     <div>
//       <h1>Value of num is {num}</h1>
//       <button onClick={btnClicked}>Click</button>
//     </div>
//   )
// }

// export default App
