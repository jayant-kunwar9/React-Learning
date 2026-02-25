// import {useState} from 'react';

// export default function LikeButton(){


//     let [isLiked , setIsLiked] = useState(false);

    

//     let toggleLike = () => {
//         setIsLiked(!isLiked);  // toggle is used , in which if isLiked is true , it will be set to false and vice versa...
//     };

//     let likeStyle = {color: "red"};

//     return (
//         <div>
//             <p onClick = {toggleLike}>
//                 {isLiked ? (
//                     <i className = "fa-solid fa-heart" style={likeStyle}></i>    // link is copied from font awesome website...
//                 ):(
//                     <i className="fa-regular fa-heart"></i>
//                 )}
                
//             </p>
//         </div>
//     )
// }