import React, { useState } from "react";
import Modal from "./components/Model";

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Reusable Modal Example</h1>
      <button onClick={() => setIsModalOpen(true)}>Open Modal</button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Welcome </h2>
        <p>This is a reusable modal component.</p>
        <button onClick={() => alert("You clicked inside modal!")}>
          Click Me
        </button>
      </Modal>
    </div>
  );
};

export default App;