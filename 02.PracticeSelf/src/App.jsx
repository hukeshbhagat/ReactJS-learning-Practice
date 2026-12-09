// 7/12

// function Welcome() {
//     return(
//         <>
//         <h1>Hello, React!</h1>
//         <p>Today is my first React day.</p>
//         </>
//     )
// }

// export default Welcome



// import Greeting from "./Greeting";

// function App() {
//   return(
//     <>
//     <Greeting message="Welcome to React Practice" description="I am learning React step by step." />
//     <Greeting message="Welcome to JavaScript Practice" description="I am learning JavaScript step by step." />
//     </>
//   )
// }

// export default App



// import StudentCard from "./StudentCard";

// function App() {
//   return(
//     <>
//     <StudentCard name="Lucky" age={24} course="BSC-IT" />

//     <StudentCard name="Dev" age={23} course="BCA" />
//     </>
//   )
// }

// export default App


// 08/12 Destructuring props


// import ProductCard from "./ProductCard"

// function App() {
//   return(
//     <>
//     <ProductCard productName="Laptop" price={50000} brand="HP" />

//     <ProductCard productName="Mobile" price={20000} brand="iBall" />

//     <ProductCard productName="Bag" price={3000} brand="Skybag" />
//     </>
//   )
// }

// export default App


import ProfileCard from "./ProfileCard";

function App() {
  return(
  <>
  <ProfileCard name="Lucky" role="Developer" experience="Fresher" location="Nagpur" />

  <ProfileCard name="Dev" role="Designer" experience="1 Year" location="Pune" />

  <ProfileCard name="Nehal" role="Tester" experience="2 Year" location="Mumbai" />
  </>
  )
}

export default App