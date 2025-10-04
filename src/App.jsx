/**

 * The main App component.
 *

 * This component renders the Vite and React logos, a counter

 * that increments when the button is clicked, and a paragraph

 * with links to the Vite and React documentation.
 *

 * Edit this file and save to test HMR.

 */
import React, { useState } from "react";

function ClassEditor({ classDefs, setClassDefs }) {
  const handleClassDefChange = (idx, field, value) => {
    const newDefs = [...classDefs];
    newDefs[idx][field] = value;
    setClassDefs(newDefs);
  };

  return (
    <div>
      {classDefs.map((cd, idx) => (
        <div
          key={idx}
          style={{
            marginBottom: "16px",
            border: "1px solid #ccc",
            padding: "8px",
            borderRadius: "8px",
          }}
        >
          <label>Class Name: </label>
          <input
            value={cd.name}
            onChange={(e) => handleClassDefChange(idx, "name", e.target.value)}
          />
          <br />
          <label>Method Name: </label>
          <input
            value={cd.method}
            onChange={(e) => handleClassDefChange(idx, "method", e.target.value)}
          />
          <br />
          <label>Method Body: </label>
          <input
            value={cd.body}
            onChange={(e) => handleClassDefChange(idx, "body", e.target.value)}
            style={{ width: "80%" }}
          />
          <br />
          {cd.extends && <div>Extends: {cd.extends}</div>}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(1);
  const [generatedCode, setGeneratedCode] = useState("");
  const [output, setOutput] = useState("");

  // Method Overriding Simulation
  const [classDefs, setClassDefs] = useState([
    {
      name: "Parent",
      method: "display()",
      body: 'System.out.println("Display from Parent class");',
    },
    {
      name: "Child",
      method: "display()",
      body: 'System.out.println("Display from Child class");',
      extends: "Parent",
    },
  ]);

  const handleExecute = () => {
    const classLines = classDefs.map((cd) => {
      const ext = cd.extends ? ` extends ${cd.extends}` : "";
      return `class ${cd.name}${ext} {\n    void ${cd.method} {\n        ${cd.body}\n    }\n}`;
    });

    const mainLines = [
      "public class TestOverriding {",
      "    public static void main(String[] args) {",
      "        Parent obj1 = new Parent();",
      "        obj1.display();",
      "        Child obj2 = new Child();",
      "        obj2.display();",
      "        Parent ref = new Child();",
      "        ref.display();",
      "    }",
      "}",
    ];

    const code = classLines.join("\n\n") + "\n\n" + mainLines.join("\n");
    setGeneratedCode(code);

    // Simulated output
    const outLines = [
      "Display from Parent class",
      "Display from Child class",
      "Display from Child class  (runtime polymorphism)",
    ];
    setOutput(outLines.join("\n"));

    setStep(3);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>
        Method Overriding Virtual Lab
      </h1>

      {step === 1 && (
        <div>
          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>
            Step 1: Edit Class Definitions
          </h2>
          <ClassEditor classDefs={classDefs} setClassDefs={setClassDefs} />
          <button
            onClick={handleExecute}
            style={{
              marginTop: "10px",
              padding: "10px 20px",
              fontWeight: "bold",
              backgroundColor: "#4CAF50",
              color: "white",
              borderRadius: "8px",
              border: "none",
            }}
          >
            Execute ▶
          </button>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>
            Generated Java Program
          </h2>
          <div
            style={{
              border: "1px solid black",
              padding: "8px",
              fontFamily: "monospace",
              whiteSpace: "pre",
              overflowX: "auto",
              maxHeight: "400px",
              backgroundColor: "#f0f0f0",
              borderRadius: "8px",
            }}
          >
            {generatedCode}
          </div>

          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Output</h2>
          <div
            style={{
              border: "1px solid black",
              padding: "8px",
              fontFamily: "monospace",
              whiteSpace: "pre",
              overflowX: "auto",
              backgroundColor: "#f9f9f9",
              borderRadius: "8px",
            }}
          >
            {output}
          </div>

          <button
            onClick={() => setStep(1)}
            style={{
              marginTop: "10px",
              padding: "8px 16px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "6px",
            }}
          >
            ← Previous
          </button>
        </div>
      )}
    </div>
  );
}
