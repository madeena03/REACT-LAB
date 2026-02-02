import React, { useState,useEffect } from 'react'

function App() {
  const [users,setusers]=useState([]);
  useEffect(()=>{
     fetch("https://jsonplaceholder.typicode.com/users")
     .then((response)=>response.json())
     .then((data)=>setusers(data))
  },[] )
  return (
    <div>
      <h2>userlist</h2>
      <div>
        {users.map((Details)=>(
          <div key={users.id}>
            <p>Name:{Details.name}</p>
            <p> user Email:{Details.email}</p>
            
          </div>

        ))}
      </div>
    </div>
  )
}

export default App
