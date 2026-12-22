import { createRoot } from 'react-dom/client'
import './index.css'

/* ====== Props CHildren ====== */

// function Son(props) {
//   return (
//     <div style={{ background: 'lightgreen' }}>
//       <h2>This is son block</h2>
//       <div>{props.children}</div>
//     </div>
//   );
// }

// function Daughter(props) {
//   return (
//     <div style={{ background: 'lightblue' }}>
//       <h2>This is daughter block</h2>
//       <div>{props.children}</div>
//     </div>
//   );
// }

// function Parent() {
//   return (
//     <div>
//       <h1>Parent Block</h1>
//       <Son>
//         <p>React Block - By Son</p>
//       </Son>
//       <Daughter>
//         <p>React Block - By Daughter</p>
//       </Daughter>
//     </div>
//   )
// }

// createRoot(document.getElementById('root')).render(<Parent />);



/* ====== React Event ====== */

// function EventCall() {
//   const show = () => {
//     alert("Successfully Call");
//   }

//   return (
//     <button onClick={() => { show() }}>Click here</button>
//   )
// }

// createRoot(document.getElementById('root')).render(<EventCall />);



/* ====== React List ====== */

// function ListCall() {
//   const cars = ['ford', 'toyota', 'mahindra'];
//   return (
//     <>
//       <ul>
//         {cars.map((car) => <li>{car}</li>)}
//       </ul>
//     </>
//   )
// }

// createRoot(document.getElementById('root')).render(<ListCall />);



/* ====== React Form ====== */

// import { useState } from 'react'

// function MyForm() {
//   const [name, setName] = useState("");

//   return (
//     <form>
//       <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
//       <p>Enter Name : {name}</p>
//     </form>
//   )
// }

// createRoot(document.getElementById('root')).render(< MyForm />);



/* ====== React Form 2 ====== */

// import { useState } from 'react'

// function MyForm() {
//   const [name, setName] = useState("");

//   function handleChange(e) {
//     setName(e.target.value);
//   }

//   return (
//     <form>
//       <input type="text" value={name} onChange={handleChange} />
//       <p>Please Enter Name : {name}</p>
//     </form>
//   )
// }

// createRoot(document.getElementById('root')).render(< MyForm />);


/* ====== React Form 3 ====== */

import { useState } from 'react'

function MyForm() {
  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={handleChange} />
      <input type="submit" />
    </form>
  )
}

createRoot(document.getElementById('root')).render(< MyForm />);