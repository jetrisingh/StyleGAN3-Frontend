import React, { useState } from "react";
import "./App.css";

function App() {
  const [apiLink, setApiLink] = useState("");
  const [seed, setSeed] = useState(42);
  const [truncation, setTruncation] = useState(0.7);
  const [styleLayer, setStyleLayer] = useState("all");
  const [shapeLayer, setShapeLayer] = useState("middle");
  const [textureLayer, setTextureLayer] = useState("fine");
  const [styleValues, setStyleValues] = useState(Array(7).fill(0));
  const [shapeValues, setShapeValues] = useState(Array(6).fill(0));
  const [textureValues, setTextureValues] = useState(Array(7).fill(0));
  const [numImages, setNumImages] = useState(1);
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleGenerate = async () => {
    if (!apiLink) {
      alert("Please enter API link");
      return;
    }

    const payload = {
      seed,
      truncation,
      num_images: numImages,
      style: { layer: styleLayer, values: styleValues },
      shape: { layer: shapeLayer, values: shapeValues },
      texture: { layer: textureLayer, values: textureValues },
    };

    try {
      const res = await fetch(`${apiLink}/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setImages(data.images || []);
    } catch (err) {
      console.error(err);
      alert("Error generating images");
    }
  };

  const handleTextureChange = async () => {
    if (!selectedImage) {
      alert("Select an image first");
      return;
    }

    const payload = {
      image: selectedImage,
      texture: { layer: textureLayer, values: textureValues },
    };

    try {
      const res = await fetch(`${apiLink}/texture`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setSelectedImage(data.modifiedImage);
    } catch (err) {
      console.error(err);
      alert("Error applying texture");
    }
  };

  const renderSliders = (label, values, setValues) =>
    values.map((val, i) => (
      <div key={i} className="slider-group">
        <label>{label} {i}:</label>
        <input
          type="range"
          min="-1"
          max="1"
          step="0.01"
          value={val}
          onChange={(e) => {
            const newVals = [...values];
            newVals[i] = parseFloat(e.target.value);
            setValues(newVals);
          }}
        />
        <span>{val.toFixed(2)}</span>
      </div>
    ));

  return (
    <div className="container">
      <h1>StyleGAN3 Customizer</h1>

      <div className="section">
        <label>API Link:</label>
        <input
          type="text"
          value={apiLink}
          onChange={(e) => setApiLink(e.target.value)}
          placeholder="https://your-api.com"
        />
      </div>

      <div className="section">
        <label>Seed:</label>
        <input
          type="range"
          min="0"
          max="100"
          value={seed}
          onChange={(e) => setSeed(parseInt(e.target.value))}
        />
        <span>{seed}</span>

        <label>Truncation:</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={truncation}
          onChange={(e) => setTruncation(parseFloat(e.target.value))}
        />
        <span>{truncation.toFixed(2)}</span>

        <label>Number of Images:</label>
        <input
          type="number"
          min="1"
          value={numImages}
          onChange={(e) => setNumImages(parseInt(e.target.value))}
        />
      </div>

      <div className="section">
        <h2>Style Controls</h2>
        <label>Layer:</label>
        <select value={styleLayer} onChange={(e) => setStyleLayer(e.target.value)}>
          <option value="all">All</option>
          <option value="coarse">Coarse</option>
          <option value="middle">Middle</option>
          <option value="fine">Fine</option>
        </select>
        {renderSliders("Style", styleValues, setStyleValues)}
      </div>

      <div className="section">
        <h2>Shape Controls</h2>
        <label>Layer:</label>
        <select value={shapeLayer} onChange={(e) => setShapeLayer(e.target.value)}>
          <option value="all">All</option>
          <option value="coarse">Coarse</option>
          <option value="middle">Middle</option>
          <option value="fine">Fine</option>
        </select>
        {renderSliders("Shape", shapeValues, setShapeValues)}
      </div>

      <div className="section">
        <h2>Texture Controls</h2>
        <label>Layer:</label>
        <select value={textureLayer} onChange={(e) => setTextureLayer(e.target.value)}>
          <option value="all">All</option>
          <option value="coarse">Coarse</option>
          <option value="middle">Middle</option>
          <option value="fine">Fine</option>
        </select>
        {renderSliders("Texture", textureValues, setTextureValues)}
      </div>

      <button onClick={handleGenerate}>Generate Images</button>

      <div className="image-grid">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Generated ${idx}`}
            className={selectedImage === img ? "selected" : ""}
            onClick={() => setSelectedImage(img)}
          />
        ))}
      </div>

      {selectedImage && (
        <div className="section">
          <h2>Selected Image</h2>
          <img src={selectedImage} alt="Selected" className="preview" />
          <button onClick={handleTextureChange}>Apply Texture</button>
        </div>
      )}
    </div>
  );
}

export default App;
import './App.css';