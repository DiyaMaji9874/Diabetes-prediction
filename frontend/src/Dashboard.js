import React, { useState } from "react";

function Dashboard() {
  const [result, setResult] = useState("");

  const predict = async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target));

    const res = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pregnancies: +data.preg,
        glucose: +data.glucose,
        bp: +data.bp,
        skin: +data.skin,
        insulin: +data.insulin,
        bmi: +data.bmi,
        dpf: +data.dpf,
        age: +data.age
      })
    });

    const resultData = await res.json();
    setResult(resultData.result);
  };

  return (
    <div className="card">
      <h2>Diabetes Prediction</h2>
      <form onSubmit={predict}>
        <input name="preg" placeholder="Pregnancies" />
        <input name="glucose" placeholder="Glucose" />
        <input name="bp" placeholder="Blood Pressure" />
        <input name="skin" placeholder="Skin Thickness" />
        <input name="insulin" placeholder="Insulin" />
        <input name="bmi" placeholder="BMI" />
        <input name="dpf" placeholder="DPF" />
        <input name="age" placeholder="Age" />
        <button type="submit">Predict</button>
      </form>

      {result && <h3>Result: {result}</h3>}
    </div>
  );
}

export default Dashboard;
