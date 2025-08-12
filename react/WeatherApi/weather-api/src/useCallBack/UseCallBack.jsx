import React, { useState, useCallback } from 'react';
import Child from './Child';

function UseCallBack() {
  const [count, setCount] = useState(0);

  const fun = useCallback(() => {
    console.log( 5+5);
  }, []);

  return (
    <div>
      <Child data={fun}/>
      <h2>Count: {count}</h2>
      <button onClick={()=>{setCount(count+1)}}>Increment</button>
    </div>
  );
}

export default UseCallBack;
