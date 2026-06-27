import React from 'react'

const App = () => {

  function inputChanging(val){
    console.log(val);
  }
 
  return (
    <div>
      {/* <input onChange={function(elem){
        inputChanging(elem.target.value)
      }}
      type="text" placeholder='Enter Text'
      /> */}

      {/* <div onMouseMove={(elem)=>
        console.log(elem.clientX)
      }
      className="box"></div> */}


      
    </div>
  )
}

export default App
