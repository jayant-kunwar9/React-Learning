// function handleClick(event){
//     console.log("Hello")
//     console.log(event)   // event is an object which contains all the information about the event that occurred like (type, target, data associated with the event, etc...)
// }

// function handleHover(e){
//     e.stopPropagation();   // stop event bubbling...
//     console.log("Bye")

// }

// function handledblClick(){
   
//     console.log("Double Clicked")
// }
// export default function Button (){
//     return (
//         <div onClick ={handleClick}>
//             <button>Click Me</button>

//             <p onMouseEnter ={handleHover}>This is Clickable Paragraph</p>

//              <button onDoubleClick={handledblClick}>Double Click Me</button>   {/*here, we i single click on the doubleclikable button, it prints  "Hello", so for that , i have to use settimeout ans all... */}
//         </div>
//     )
// }