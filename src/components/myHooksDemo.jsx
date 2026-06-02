import { useState } from "react";

export default function MyHooksDemo() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>My counter Value is: {count}</h1>

      <button onClick={() => setCount(count + 1)}>Add</button>

      <button onClick={() => setCount(count - 1)}>Less</button>
    </div>
  );
}