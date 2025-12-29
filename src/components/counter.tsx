import { useState } from 'react'

function Counter() {
    let [count,setCount] = useState(0)
  return (
    <div className='text-center'>
        <h1 className='mb-3 text-3xl'>Counter</h1>
        <h1 className='mb-3 text-3xl'>{count}</h1>
        <button className='me-2 border rounded p-1' onClick={()=>{setCount(count+1)}}>Increament</button>
        <button className='me-2 border rounded p-1' onClick={()=>{setCount(count-1)}}>Decreament</button>
    </div>
  )
}

export default Counter;