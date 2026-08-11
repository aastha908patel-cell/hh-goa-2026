import { useState } from "react";
import domtoimage from "dom-to-image-more";
import "./App.css";

import Header from "./components/Header";
import UploadSection from "./components/UploadSection";
import PreviewCard from "./components/PreviewCard";

function App() {
  const [image, setImage] = useState(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");

  const handleImageUpload = (file) => {
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    setImage(reader.result);
  };

  reader.readAsDataURL(file);
};

  const generateCard = async () => {
  const card = document.querySelector(".builder-card");

  if (!card) return;

  try {
    const dataUrl = await domtoimage.toPng(card, {
      quality: 1,
      bgcolor: "transparent",
      cacheBust: true,
      style: {
        transform: "scale(1)",
      },
    });

    const link = document.createElement("a");
    link.download = "HH-Goa-Builder-Card.png";
    link.href = dataUrl;
    link.click();
  } catch (err) {
    console.error(err);
    alert("Failed to generate card.");
  }
};

  return (
    <div className="app">

      <Header />

      <p className="description">
        Upload your photo and create your personalized Hacker House Goa 2026 Builder Card.
      </p>

      <div className="main-content">

        <div className="left-panel">

          <UploadSection onImageUpload={handleImageUpload} />

          <div className="details-form">

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Your Role / Stack"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />

            <input
              type="text"
              placeholder="GitHub Username"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
            />

            <input
              type="text"
              placeholder="LinkedIn Username"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
            />

          </div>

          <button
            className="generate-btn"
            onClick={generateCard}
          >
            🚀 Generate Builder Card
          </button>

        </div>

        <PreviewCard
          image={image}
          name={name}
          role={role}
          github={github}
          linkedin={linkedin}
        />

      </div>

    </div>
  );
}

export default App;