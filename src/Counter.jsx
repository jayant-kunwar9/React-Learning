
import {useState} from 'react';

export default function Counter(){
    let [count , setCount] = useState(0); // useState is a Hook which allows to have state variables in functional components

    let incCount=()=>{
        setCount((currCount)=>{
            return currCount+1;
        });          // setCount is used to update the value of count

        setCount((currCount)=>{
            return currCount+1;
        });         // this is callback function which is used to update the value of count based on the previous value of count... this is useful when we have to update the state based on the previous state...

        // setCount(25);   // this will set the count to 25 directly without considering the previous value of count... so if we click the button once , count will be set to 25 and if we click it again , count will be set to 25 again instead of 26... so this is not recommended when we have to update the state based on the previous state...

    } ;

    // let decCount =()=>{  // function to decrease count
    //     setCount(count -1);
    // }

    return (
        <div>
            {/* <button onClick = {decCount}>Decrease Count</button> */}
            <h2>Count = {count}</h2>  
            <button onClick = {incCount}>Increase Count</button>   
            
        </div>
    );

}
