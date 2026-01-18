import React, { useState } from "react";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [formData, setFormData] = useState({
    Pregnancies: "",
    Glucose: "",
    BloodPressure: "",
    SkinThickness: "",
    Insulin: "",
    BMI: "",
    DiabetesPedigreeFunction: "",
    Age: ""
  });

  const [result, setResult] = useState("");

  const handleLogin = () => {
    setLoggedIn(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const values = Object.values(formData).map(Number);

    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ data: values })
    });

    const data = await response.json();
    setResult(data.prediction);
  };

  if (!loggedIn) {
    return (
      <div className="login">
        <h2>Patient Login</h2>
        <input placeholder="Username" />
        <input placeholder="Password" type="password" />
        <button onClick={handleLogin}>Login</button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h2>Diabetes Prediction Dashboard</h2>

      {Object.keys(formData).map((key) => (
        <input
          key={key}
          name={key}
          placeholder={key}
          value={formData[key]}
          onChange={handleChange}
        />
      ))}

      <button onClick={handleSubmit}>Predict</button>

      {result && <h3>Result: {result}</h3>}
    </div>
  );
}

export default App;
