import React, { useState , useEffect} from 'react'

const Concept = () => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log('count', count)
  }, [count])

  return (
    <div>
      <h1>useEffect</h1>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  )
}

export default Concept