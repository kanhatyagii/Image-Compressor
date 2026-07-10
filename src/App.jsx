import React from "react";
import Compressor from "./components/Compressor";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="hero">
        <h1>PixelShrink</h1>

        <p>
          Optimize your images in seconds without compromising quality.
        </p>
      </header>

      <Compressor />
    </div>
  );
}

export default App;