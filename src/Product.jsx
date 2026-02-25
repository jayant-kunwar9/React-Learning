// import "./Product.css"

// function Product({title, price, features, features2}){   {/*Here, we are using the title and price as props passing */}
// let isDiscount = price>30000;
// let styles = {backgroundColor: isDiscount ? "green" : null }
//     return (
//         <div className = "Product" style ={styles}>
//             <h2>{title}</h2>
//             <h3>Price: {price}</h3>
//             <p> {features}</p>         {/*This is for ARRAY*/}
//               <p>Features2: {features2?.a}</p>     {/*This is for OBJECT, we cannot directly render object, so we neend to render the KEY of object... */}
//               {isDiscount? <p>"5 % discount"</p>: null}  {/*This is a conditional statement*/}
//         </div>
//     )
// }

// export default Product;

// Here, we write all the description of our Product :  Title, Description, Name etc.. ;;
// which later store in the ProductTab file and that ProductTab file is imported in App.jsx, in this way the component hierarchy works..