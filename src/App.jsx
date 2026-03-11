import { useState } from "react";

function App() {

  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h1>Hello Folks! 👋</h1>
      <h2>My First React App is Running Successfully 🚀</h2>
      <p>React + Vite setup is working!</p>

      <div
        style={{
          border: "2px solid white",
          padding: "20px",
          width: "300px",
          margin: "30px auto",
          borderRadius: "10px"
        }}
      >
        <h2>React Counter App</h2>

        <h3>Count: {count}</h3>

        <button onClick={increase}>Increase</button>

        <button onClick={decrease} style={{ margin: "10px" }}>
          Decrease
        </button>

        <button onClick={reset}>Reset</button>
      </div>

    </div>
  );
}

export default App;