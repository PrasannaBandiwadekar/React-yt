import React from 'react'
import Card from './components/Card'
const App = () => {
  return (
    <div className="Parent">
      <Card user="Kshitij" age={25} img="https://images.unsplash.com/photo-1777329857342-e07584bd6c63?q=80&w=1189&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
      <Card user="Prasanna" age={22} img="https://images.unsplash.com/photo-1764351661280-bda9c2a653ff?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
    </div>
  )
}

export default App
