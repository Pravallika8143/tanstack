import { useState } from 'react'

function Counter() {
    let [count,setCount] = useState(0)
  return (
    <div className="text-center border p-6 m-5 rounded-xl shadow-md max-w-sm mx-auto">
      <h1 className="mb-3 text-3xl font-bold">Counter</h1>
      <h1 className="mb-4 text-4xl font-semibold">{count}</h1>

      <button
        className="me-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
        onClick={()=>{setCount(count+1)}}
      >
        Increment
      </button>

      <button
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        onClick={()=>{setCount(count-1)}}
      >
        Decrement
      </button>
    </div>
  )
}

export default Counter;