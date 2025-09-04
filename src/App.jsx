"use client"

import React, { useState } from 'react'
import getMessage from './action/Action'


function App() {
  const [msg , setMsg] = useState('')

  const HandleClick = async() => {
    const data = await getMessage()
    setMsg(data)
  }
  return (
    <div>
      <button onClick={HandleClick}>Get Message</button>
      <p>{msg}</p>
    </div>
  )
}

export default App
