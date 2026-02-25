import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
//import Form from './Form'
//import Button from './Button'
//import Compo1 from './Compo1.jsx';
//import ProductTab from './ProductTab.jsx';
//import Activity1 from './Activity1.jsx';
// import Form from './Form.jsx';
import Counter from './Counter.jsx';
//import LikeButton from './likeButton.jsx';





// function Heading(){
//   return(
//       <h1>I am a Heading</h1>
//   )
  
// }

function App() {

  //let name = "Jayant";

  return (
    <div>

      {/*Whatever , write under {} , works as JavaScript*/}
      {/* <p>2*2={2*2}</p>                
      <p>Name is {name}</p> */}


      {/* This is Rendering of Component */}
     {/* <Heading/>          
     <Compo1/> */}

      {/* <Activity1 userName = "Jayant" textColor= "blue"/>
     <ProductTab/> */}

     {/* <Button/> */}

     {/* <Form/> */}

      <Counter/>


      {/* <LikeButton/> */}




     </div>
  )
}

export default App
