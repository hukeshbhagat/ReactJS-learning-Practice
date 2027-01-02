// import User from "./User";

// function App() {
//   return (
//     <>
//     <User name="Lucky"/>
//     <User name="Rahul"/>
//     <User name="Amit"/>
//     </>
//   )
// }

// export default App

// import User from "./User";

// function App() {
//   return (
//     <>
//     <User name="Lucky" age = "24" />
//     <User name="Rahul" age = "23" />
//     <User name="Amit" age = "22" />
//     </>
//   )
// }

// export default App

// 29/11

// Student Component

// import Student from "./Student";

// function App() {
//   return (
//     <>
//       <Student name="Lucky" course="BSC-IT" college="GH Raisoni College" />
//       <br />

//       <Student name="Dev" course="BSC-IT" college="GH Raisoni College" />

//       <br />

//       <Student name="Nehal" course="BSC-IT" college="GH Raisoni College" />
//     </>
//   );
// }

// export default App;

// Product Component

// import Product from "./Product";

// function App() {
//   return(
//     <>
//     <Product productName = "Laptop" price = {50000} brand = "HP"/>

//     <Product productName = "Mobile" price = {20000} brand = "Samsung"/>

//     <Product productName = "Headphones" price = {3000} brand = "Boat"/>
//     </>
//   )
// }

// export default App

// Profile Card

// import ProfileCard from "./ProfileCard";

// function App() {
//   return(
//     <>
//     <ProfileCard name= "Hukesh" role= {"Full Stack Developer"} experience= "Fresher" location= "Nagpur"/>

//     <ProfileCard name= "Dev" role= {"Full Stack Developer"} experience= "Fresher" location= "Nagpur"/>

//     <ProfileCard name= "Nehal" role= {"Full Stack Developer"} experience= "Fresher" location= "Nagpur"/>
//     </>
//   )
// }

// export default App

// import User from "./User"

// function App() {
//   return(
//     <>
//     <User name="Lucky" age = {24}/>
//     </>
//   )
// }

// export default App

// import Student from "./Student";

// function App() {
//   return(
//     <>
//     <Student name="Lucky" age={24} course="BSC-IT" college="Raisoni"/>

//     <Student name="Dev" age={23} course="BSC-IT" college="Raisoni"/>

//     <Student name="Nehal" age={22} course="BSC-IT" college="Raisoni"/>
//     </>
//   )
// }

// export default App

// import Product from "./Product";

// function App() {
//   return(
//     <>
//     <Product productName="Laptop" price={50000} brand="HP"/>
//     <Product productName="Mobile" price={20000} brand="iBall"/>
//     <Product productName="bag" price={3000} brand="Skybag"/>
//     </>
//   )
// }

// export default App

// import ProfileCard from "./ProfileCard";

// function App() {
//   return(
//     <>
//     <ProfileCard name="Hukesh Bahgat" role="Developer" experience="Fresher" location="Nagpur"/>

//     <ProfileCard name="Dev Paliya " role="Developer" experience="Fresher" location="Nagpur"/>

//     <ProfileCard name="Nehal Bansod" role="Developer" experience="Fresher" location="Nagpur"/>
//     </>
//   )
// }

// export default App

// import Employeecard from "./Employeecard";

// function App() {
//   return(
//     <>
//     <Employeecard name="Hukesh Bhagat" position="Developer" salary={25000} department="IT"/>

//     <Employeecard name="Dev Paliya" position="Developer" salary={25000} department="IT"/>

//     <Employeecard name="Nehal Bansod" position="Developer" salary={25000} department="IT"/>
//     </>
//   )
// }

// export default App

// useState hook heading

// import {useState} from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <>
//     <h1>{count}</h1>
//     <button onClick={() => setCount(count + 1)}>Increase</button>
//     </>
//   )
// }

// export default App;

// 03/12 useState Hooks

// import {useState} from "react";

// function App() {
//   const [count,setCount] = useState(10);

//   return(
//     <>
//     <h1>{count}</h1>
//     <button onClick={() => setCount(count + 1)}>Increase</button>
//     <button onClick={() => setCount(count - 1)}>Decrease</button>
//     <button  onClick={() => setCount(10)}>Reset</button>

//     </>
//   )

// }

// export default App;

// Toggle component

// import Toggle from "./Toggle";

// function App() {
//   return (
//     <>
//     <Toggle/>
//     </>
//   )
// }

// export default App

// 14/12

// import { useState } from "react";

// function App() {
//     const [count,setCount] = useState(0);

//     return (
//         <>
//         <h1>{count}</h1>
//         <button onClick={() => setCount(count + 1)}>Increase</button>
//         </>
//     )
// }

// export default App;

// import { useState } from "react";

// function App() {
//     const [count,setCount] = useState(10);

//     return(
//         <>
//         <h1>{count}</h1>
//         <button onClick={() => setCount(count + 1)}>Increase</button>
//         <button onClick={() => setCount(count - 1)}>Decrease</button>
//         <button onClick={() => setCount(10)}>Reset</button>
//         </>
//     )
// }

// export default App

// import Toggle from "./Toggle";

// function App() {
//     return (
//         <>
//             <h1>React Day 5</h1>
//             <Toggle />
//         </>
//     );
// }

// export default App;

// import { useState } from "react";

// function App() {
//     const [likes,setLikes] = useState(0)

//     return (
//         <>
//         <h2>{likes} Likes</h2>
//         <button onClick={() => setLikes(likes + 1)}>Increase</button>

//         <button onClick={() => {
//             if(likes > 0) {
//                 setLikes(likes -1)

//             }
//         }}>Unlike</button>

//         </>
//     )
// }

// export default App

// 16/12 useState again practice

// 1.

// import { useState } from "react";

// function App() {
//     const [count,setCount] = useState(5)

//     return(
//         <>
//         <h2>{count}</h2>
//         <button onClick={() => setCount(count + 1)}>Increase</button>

//         <button onClick={() => setCount(count - 1)}>Decrease</button>

//         <button onClick={() => setCount(5)}>Reset</button>

//         </>
//     )
// }

// export default App

// 2.

// import { useState } from "react";

// function App() {
//     const [show,setShow] = useState(false)

//     return(
//         <>
//         <button onClick={() => setShow(!show)}>Show / Hide</button>

//         {show && (
//             <h2>Hello react</h2>
//         )}

//         </>
//     )
// }

// export default App

// import { useState } from "react";

// function App() {
//     const [like,setLikes] = useState(0)

//     return(
//         <>
//         <h2> { like } likes</h2>
//         <button onClick={() => setLikes(like + 1)}>like</button>

//         <button onClick={() => {
//             if (like > 0) {
//                 setLikes(like - 1)
//             }
//         }}>Unlike</button>

//         </>

//     )
// }

// export default App

// 18/12 Day 6 useState + Events

/* <button onClick={ handleClick }>Click Me</button>

        const [name, setName] = useState("Lucky");

        const [show,setShow] = userState(true) */

// 1.
// import { useState } from "react";

// function App() {
//     const [name,setName] = useState("Lucky")

//     return(
//     <>
//     <h2>Hello {name}</h2>
//     <button onClick={() => setName("Developer")}>click</button>
//     </>
//     )

// }

// export default App

// 2.
// import { useState } from "react";

// function App() {
//     const [show,setShow] = useState(true)

//     return(
//         <>
//         {show && <h2>Hello React</h2>}
//         <button onClick={() => setShow(!show)}>Hide/Show</button>
//         </>
//     )
// }

// export default App

// 3.
// import { useState } from "react";

// function App() {
//     const [input,setInput] = useState("")
//     const [show,setShow] = useState(false)

//     return(
//         <>

//         <input type="text" onChange={(e) => setInput(e.target.value)} />
//         <button onClick={() => setShow(!show)}>Click</button>

//         {show && input.trim() !== "" && <h2>Hello {input}</h2> }
//         </>
//     )
// }

// export default App

// 20/12
// counter App

// import { useState } from "react";

// function App() {
//         const [count,setCount] = useState(0)

//         return(
//                 <>
//                 <h2>Number of count is = {count}</h2>
//                 <button onClick={() => setCount(count + 1)}>Increase</button>
//                 <button onClick={() => setCount(count - 1)}>Decrease</button>
//                 <button onClick={() => setCount(0)}>Reset</button>
//                 </>
//         )
// }

// export default App

// import { useState } from "react";

// function App() {
//         const [input,setInput] = useState("")
//         const [show,setShow] = useState(false)

//         return(
//                 <>
//                 <input onChange={(e) => setInput(e.target.value)} type="text" />
//                 <button onClick={() => setShow(!show)}>Click Me</button>

//                 {show && input.trim() !== "" && <h2>Hello {input}</h2>}

//                 </>
//         )
// }

// export default App

// 4.

// import { useState } from "react";

// function App() {
//         const [mes,setMes] = useState("Welcome to React.")
//         const [back,setBack] = useState(false)

//         return(
//                 <>
//                 <div style={{backgroundColor: back ? "red" : "white"}}>
//                         <h2>{mes}</h2>
//                 <button
//                 onClick={() => {
//                         setMes(back ? "Welcome to React." : "You clicked the button!")
//                         setBack(!back)
//                         }}  >BG Change Btn</button>
//                 </div>
//                 </>
//         )
// }

// export default App

// 5.

// import { useState } from "react";

// function App() {
//         const [count,setCount] = useState(0)

//         return(
//                 <>
//                 <h2>count = {count}</h2>

//                 <button onClick={() => setCount(count + 1)}>Increase Btn</button>

//                 <button onClick={() => {if(count > 0) {
//                         setCount(count -1)
//                 } }}>Decrease Btn</button>

//                 <button onClick={() => setCount(0)}>Reset Btn</button>
//                 </>
//         )

// }

// export default App

// import { useState } from "react";

// function App() {
//         const [input,setInput] = useState("")
//         const [show,setShow] = useState(false)

//         return(
//                 <>
//                 <input type="text" onChange={(e) => setInput(e.target.value)}/>
//                 <button onClick={() => setShow(true)}>Show Greeting</button>

//                 {show && <h2>Hello {input}! Welcome to React.</h2> }
//                 </>
//         )
// }

// export default App

// 3.

// import { useState } from "react";

// function App() {
//         const [input,setInput] = useState("");
//         const [show,setShow] = useState(false);

//         return(
//                 <>
//                 <input type="text" value={input} onChange={(e) => setInput(e.target.value)}/>

//                 <button onClick={() => setShow(!show)}>Show/Hide</button>
//                 <button onClick={() => {setInput("")
//                         setShow(false)
//                 } }>Reset</button>

//                 {show && <h2>Hello {input}! Welcome to React.</h2> }
//                 </>
//         )

// }

// export default App

// 28/12 Repeat 5 and 6 and 3bonus

// 5.

// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <>
//       <h2>count = {count}</h2>

//       <button onClick={() => setCount(count + 1)}>Increase</button>

//       <button onClick={() => {
//         if(count > 0) {
//                 setCount(count -1)
//         }
//       } }>Decrease</button>

//       <button onClick={() => setCount(0)}>Reset</button>
//     </>
//   );
// }

// export default App;

// 6.

// import { useState } from "react";

// function App() {
//         const [input,setInput] = useState("");
//         const [show,setShow] = useState(false)
//   return <>

//   <input type="text" onChange={(e) => setInput(e.target.value)}/>
//   <button onClick={ () => setShow(true)}>Greet Btn</button>

//   {show && input.trim() !== "" && <h2>Hello {input}</h2> }

//   </>;
// }

// export default App;

// 3.

// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [show, setshow] = useState(false);

//   return (
//     <>
//       <input
//         type="text"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <button onClick={() => setshow(!show)}>Show/Hide Btn</button>

//       <button
//         onClick={() => {
//           setName("");
//           setshow(false);
//         }}
//       >
//         Reset Btn
//       </button>

//       {show && name.trim() !== "" && <h2>Hello {name}. </h2>}
//     </>
//   );
// }

// export default App;

// 25/12 Conditional Rendering

// function App() {
//         const isLoggedIn = true;

//         return (
//                 <>
//                 {isLoggedIn ? (
//                         <h2>Welcome User!</h2>) : (<h2>Please Login</h2>)}
//                 </>
//         )
// }
// export default App

// 1.

// import { useState } from "react"

// function App() {
//         const [isLoggedIn,setIsLoggedIn] = useState(true)

//         return (
//                 <>
//                 {isLoggedIn ? (<h2>Welcome</h2>) : (<h2>Login</h2>)}
//                 <button onClick={() => setIsLoggedIn(!isLoggedIn)}>Toggle</button>
//                 </>
//         )
// }

// export default App

// 2.

// import { useState } from "react";

// function App() {
//         const [show,setShow] = useState(true)

//         return(
//                 <>
//                 <button onClick={() => setShow(!show)}>Show/Hide</button>

//                 {show && <h2>Hello React</h2> }
//                 </>
//         )

// }

// export default App

// 3.

// import { useState } from "react";

// function App() {
//   const [age, setAge] = useState(0);
//   const [checked,setChecked] = useState(false)

//   return (
//     <>
//       <input type="text" onChange={(e) => {setAge(Number(e.target.value));
//         setChecked(false)
//       }

//       }
//        />

//       <button onClick={() => setChecked(true)}>Check Age</button>

//       {checked && (age >= 18 ? "Adult" : "Minor")}
//     </>
//   );
// }

// export default App;

// 4.
// import { useState } from "react";

// function App() {

//   const [darkMode,setDarkMode] = useState(false)

//   return(
//     <>
//     <div style={{
//       backgroundColor : darkMode ? "black" : "white",
//       color : darkMode ? "white" : "black",
//       padding: "30px"
//     }} >

//       <h2>{darkMode ? "Dark Mode" : "Light Mode"}</h2>

//     </div>

//     <button onClick={() => setDarkMode(!darkMode)}>Change Mode</button>
//     </>
//   )

// }

//  export default App

// import { useState } from "react";

// function App() {
//         const[loading,setLoading] = useState(true)

//         return(
//                 <>
//                 <button onClick={() => setLoading(false)}>Click Me!</button>

//                 {loading ? <h2>Loading...</h2> : <h2>Welcome Lucky</h2> }

//                 </>
//         )
// }
// export default App

// import { useState } from "react";

// function App() {

//         const [count,setCount] = useState(0)
//         const [name,setName] = useState("")
//         const [show,setShow] = useState(false)

//         return(
//                 <>
//                 <h2>count = {count}</h2>

//                 <button onClick={() => setCount(count + 1)}>Increase Btn</button>

//                 <button onClick={() => {
//                         if(count > 0) {
//                                 setCount(count - 1)
//                         }
//                 } }>Decrease Btn</button>

//                 <button onClick={() => setCount(0)}>Reset Btn</button>

//                 <br />
//                 <br />

//                 <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

//                 <button onClick={() => setShow(true)}>Show Greeting</button>

//                 {show && name.trim() !== "" && <h2>Hello {name}</h2>}

//                 </>
//         )
// }

// export default App

// 4.

// import { useState }  from "react";

// function App() {
//         const [show,setShow] = useState(false)
//         return(
//                 <>
//                 {show && <h2>Welcome Lucky</h2>}
//                 <button onClick={() => setShow(!show)}>{show ? "Logout" : "Login"}</button>
//                 </>
//         )

// }

// export default App

// 29/12 Lists & Rendering using map

// function App() {
//         const students = ["Lucky","Rahul","Amit"];

//         return(
//                 <>
//                 <h1>Student List</h1>

//                 {students.map((students,index) => (
//                         <h2 key={index}>{students}</h2>
//                 ))}
//                 </>
//         )
// }

// export default App

// 1.

// function App() {
//         const names = ["Hukesh","Dev","Nehal"];

//         return(
//                 <>
//                 <h1>Names List</h1>
//                 {names.map((name,index) => (
//                         <p key={index}>{name}</p>
//                 ))}
//                 </>
//         )
// }
// export default App

// 2.

// function App() {
//         const nums = [2,3,4,5]

//         return(
//                 <>
//                 <h2>Numbers list</h2>
//                 {nums.map((numer,index) => (
//                         <h2 key={index}>{numer} - {numer * 2}</h2>
//                 ))}
//                 </>
//         )

// }

// export default App

// 3.

// function App() {
//   let students = [
//         { id: 1, name: "Hukesh", age: 24, course: "BSC-IT" },
//         {id: 2, name: "Dev", age: 23, course: "MCA"}
// ];

//   return (
//     <>
//       {students.map((student) => (
//         <div key={student.id}>
//                 <h2>{student.name}</h2>
//                 <p>{student.age}</p>
//                 <p>{student.course}</p>

//         </div>
//       ))}
//     </>
//   );
// }

// export default App;

// 5.

// function App() {
//   const Products = [
//     { id: 1, productName: "Mobile", price: 10000 },
//     { id: 2, productName: "TV", price: 20000 },
//     { id: 3, productName: "Bottel", price: 50 },
//   ];

//   return (
//     <>
//       <h2>Product List</h2>
//       {Products.map((product) => (
//         <div key={product.id}>
//           <h2>{product.productName}</h2>
//           <h2>{product.price}</h2>
//         </div>
//       ))}
//     </>
//   );
// }

// export default App;

// 6.

// import StudentCard from "./StudentCard";

// function App() {
//   const students = [
//     { id: 1, name: "Hukesh" },
//     { id: 2, name: "Dev" },
//     { id: 3, name: "Nehal" },
//   ];
//   return (
//     <>
//       {students.map((student) => (
//         <StudentCard key={student.id} name={student.name} />
//       ))}
//     </>
//   );
// }

// export default App;

// Bonus Challenge 31/12

// import ProductCard from "./Components/ProductCard";

// function App() {

//   const products = [
//     {No: 1, name: "Book", price: 200},
//     {No: 2, name: "Pen", price: 20},
//     {No: 3, name: "Pencil", price: 10},
//     {No: 4, name: "Shopner", price: 5}
//   ]
//   return(
//     <>
//     <h2>Product App</h2>
//     {products.map((product) => (
//       <ProductCard key={product.No} name={product.name} price={product.price}/>

//     ))}
//     </>
//   )
// }

// export default App

// 2/1/27 Day 9 Form And Input Handling

// import { useState } from "react";

// function App() {
//   const [name,setName] = useState("");

//   return (
//     <>
//     <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>

//     <h2>{name}</h2>
//     </>
//   )
// }

// export default App

// function handleSubmit(e) {
//   e.preventDefault();

//   console.log("Form Submitted");
// }

// 1.

import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted({ name: name, email: email });
  }

  function handleReset() {
    setName("");
    setEmail("");
    setPassword("");
    setSubmitted(null);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Submit Btn</button>
      </form>

      {submitted && (
        <div>
          <h2>{submitted.name}</h2>
          <h2>{submitted.email}</h2>
        </div>
      )}

      <button onClick={handleReset}>Reset Btn</button>
    </>
  );
}

export default App;
