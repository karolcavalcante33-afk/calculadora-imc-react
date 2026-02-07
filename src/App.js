import { useState } from "react";
import "./App.css";

function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [resultado, setResultado] = useState(null);

  function calcularIMC(e) {
    e.preventDefault();

    if (altura <= 0 || peso <= 0) {
      alert("Informe valores válidos");
      return;
    }

    const imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 25) classificacao = "Peso normal";
    else if (imc < 30) classificacao = "Sobrepeso";
    else if (imc < 35) classificacao = "Obesidade grau I";
    else if (imc < 40) classificacao = "Obesidade grau II";
    else classificacao = "Obesidade grau III";

    setResultado({
      imc: imc.toFixed(2),
      classificacao,
    });
  }

  return (
    <div className="container">
      <h2>Calculadora de IMC</h2>

      <form onSubmit={calcularIMC}>
        <input
          type="number"
          step="0.01"
          placeholder="Altura (ex: 1.70)"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
          required
        />

        <input
          type="number"
          step="0.1"
          placeholder="Peso (kg)"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          required
        />

        <button type="submit">Calcular</button>
      </form>

      {resultado && (
        <div className="resultado">
          <p><strong>IMC:</strong> {resultado.imc}</p>
          <p><strong>Classificação:</strong> {resultado.classificacao}</p>
        </div>
      )}
    </div>
  );
}

export default App;
