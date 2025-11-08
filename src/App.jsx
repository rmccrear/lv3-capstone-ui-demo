import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

let freeSamplesEaten = 0;

function App() {
  // const [count, setCount] = useState(0)
  const [firstName, setFirstName] = useState("")

  function handleGiveFreeIceCream(){
    freeSamplesEaten++;
    console.log(freeSamplesEaten)
  }

  return (
    <>
      <div className="hero-image">

          <div className="hero-text-container">
            <h1 className="hero-text">The Best Vintage Ice Cream</h1>
            <button className="hero-button" onClick={handleGiveFreeIceCream}> Free Sample! </button>
            <div className="free-samples">{freeSamplesEaten}</div>
          </div>
      </div>
      <h1>The Best Vintage Ice Cream</h1>
      <div className="row">
        <div className="column">
        {firstName}
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita error adipisci sit, voluptatibus assumenda animi nulla quo fugiat molestias blanditiis. Reiciendis quidem impedit excepturi hic nesciunt harum at alias pariatur.
          <button onClick={()=>{setFirstName("Bob")}}>Set Name to Bob</button>
          <button onClick={()=>{setFirstName("Joe")}}>Set Name to Joe</button>
        </div>
        <div className="column with-scroll">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo recusandae facilis optio, sapiente odit numquam aliquam sint facere laudantium molestiae eveniet impedit eius ad similique velit magni placeat provident? Voluptate!
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo recusandae facilis optio, sapiente odit numquam aliquam sint facere laudantium molestiae eveniet impedit eius ad similique velit magni placeat provident? Voluptate!
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo recusandae facilis optio, sapiente odit numquam aliquam sint facere laudantium molestiae eveniet impedit eius ad similique velit magni placeat provident? Voluptate!
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo recusandae facilis optio, sapiente odit numquam aliquam sint facere laudantium molestiae eveniet impedit eius ad similique velit magni placeat provident? Voluptate!
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo recusandae facilis optio, sapiente odit numquam aliquam sint facere laudantium molestiae eveniet impedit eius ad similique velit magni placeat provident? Voluptate!
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo recusandae facilis optio, sapiente odit numquam aliquam sint facere laudantium molestiae eveniet impedit eius ad similique velit magni placeat provident? Voluptate!
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo recusandae facilis optio, sapiente odit numquam aliquam sint facere laudantium molestiae eveniet impedit eius ad similique velit magni placeat provident? Voluptate!
        </div>
      </div>
      <footer>
        Hi
      </footer>
    </>
  )
}

export default App
