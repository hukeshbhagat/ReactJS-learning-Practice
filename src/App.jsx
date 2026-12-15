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



import { useState } from "react";

function App() {
    const [likes,setLikes] = useState(0)

    return (
        <>
        <h2>{likes} Likes</h2>
        <button onClick={() => setLikes(likes + 1)}>Increase</button>

        <button onClick={() => {
            if(likes > 0) {
                setLikes(likes -1)

            }
        }}>Unlike</button>

          
        </>
    )
}

export default App

{/* <button onClick={() => {
    if (likes > 0) {
        setLikes(likes - 1)
    }
}}>
    Unlike
</button> */}


















