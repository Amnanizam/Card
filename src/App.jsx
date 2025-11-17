import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{display:'flex',justifyContent:'center',marginTop:'40px'}}>
        <Card
        title="Beautiful Nature"
        description="A beautiful picture of a Cheetah"
        image="https://images.unsplash.com/photo-1757778281735-f26d15bff432?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDQ2fDZzTVZqVExTa2VRfHxlbnwwfHx8fHw%3D"
        />
      </div>
    </>
  )
}

export default App
