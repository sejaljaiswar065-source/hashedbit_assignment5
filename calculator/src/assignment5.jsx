import { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const add = () => setResult(Number(num1) + Number(num2));
  const subtract = () => setResult(Number(num1) - Number(num2));
  const multiply = () => setResult(Number(num1) * Number(num2));
  const divide = () => {
    if (Number(num2) === 0) {
      setResult("Cannot divide by zero");
    } else {
      setResult(Number(num1) / Number(num2));
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: "420px" }}>
        
        <h2 className="text-center text-success mb-4">
          🧮 Calculator
        </h2>

        <div className="mb-3">
          <input
            type="number"
            className="form-control"
            placeholder="Enter first number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <input
            type="number"
            className="form-control"
            placeholder="Enter second number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
        </div>

        <div className="d-grid gap-2 mb-3">
          <button className="btn btn-primary" onClick={add}>
            Add
          </button>
          <button className="btn btn-secondary" onClick={subtract}>
            Subtract
          </button>
          <button className="btn btn-warning text-white" onClick={multiply}>
            Multiply
          </button>
          <button className="btn btn-danger" onClick={divide}>
            Divide
          </button>
        </div>

        <div className="alert alert-info text-center mb-0">
          <strong>Result:</strong> {result}
        </div>

      </div>
    </div>
  );
}

export default Calculator;
