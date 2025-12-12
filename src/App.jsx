import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Editor from "@monaco-editor/react";
import Select from "react-select";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Markdown from "react-markdown";
import RingLoader from "react-spinners/RingLoader";

const App = () => {
  const [theme, setTheme] = useState("dark");

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  const options = [
    { value: "javascript", label: "JavaScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "csharp", label: "C#" },
    { value: "cpp", label: "C++" },
    { value: "php", label: "PHP" },
    { value: "ruby", label: "Ruby" },
    { value: "go", label: "Go" },
    { value: "swift", label: "Swift" },
    { value: "kotlin", label: "Kotlin" },
    { value: "typescript", label: "TypeScript" },
    { value: "rust", label: "Rust" },
    { value: "dart", label: "Dart" },
    { value: "scala", label: "Scala" },
    { value: "perl", label: "Perl" },
    { value: "haskell", label: "Haskell" },
    { value: "elixir", label: "Elixir" },
    { value: "r", label: "R" },
    { value: "matlab", label: "MATLAB" },
    { value: "bash", label: "Bash" },
  ];

  const [selectedOption, setSelectedOption] = useState(options[0]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: "#18181b",
      borderColor: "#3f3f46",
      color: "#fff",
      width: "100%",
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: "#18181b",
      color: "#fff",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "#fff",
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? "#27272a" : "#18181b",
      color: "#fff",
      cursor: "pointer",
    }),
    input: (p) => ({ ...p, color: "#fff" }),
    placeholder: (p) => ({ ...p, color: "#a1a1aa" }), // placeholder text color
  };

  const ai = new GoogleGenerativeAI("YOUR_API_KEY");
  // TC-2 implemented
  async function reviewCode() {
    setResponse("");
    setLoading(true);

    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
You are an expert-level software developer.
Review the following ${selectedOption.value} code and provide:
1. Rating
2. Improvements
3. Step-by-step explanation
4. Bugs / logic issues
5. Syntax / runtime errors
6. Fixes

Code:
${code}
`;

    const result = await model.generateContent(prompt);
    setResponse(result.response.text());
    setLoading(false);
  }

  // TC-05 IMPLEMENTED: Clear Button (Reset All)
  function clearAll() {
    setCode("");
    setResponse("");
    setSelectedOption(options[0]); // reset dropdown
  }

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div
        className={`main flex justify-between ${
          theme === "dark" ? "bg-zinc-900 text-white" : "bg-white text-black"
        }`}
        style={{ height: "calc(100vh - 90px)" }}
      >
        <div className="left h-[87.5%] w-[50%]">
          <div className="tabs !mt-5 !px-5 !mb-3 w-full flex items-center gap-[10px]">
            <Select
              value={selectedOption}
              onChange={(e) => setSelectedOption(e)}
              options={options}
              styles={customStyles}
            />

            {/* TC-05 Clear Button Added Here */}
            <button
              onClick={clearAll}
              className="btnNormal bg-zinc-900 min-w-[120px] transition-all hover:bg-zinc-800"
            >
              Clear
            </button>
            {/* //TC-1 implement */}
            <button
              onClick={() => {
                if (code === "") {
                  alert("Please enter code first");
                } else {
                  reviewCode();
                }
              }}
              className="btnNormal bg-zinc-900 min-w-[120px] transition-all hover:bg-zinc-800"
            >
              Review
            </button>
          </div>

          <Editor
            height="100%"
            theme={theme === "dark" ? "vs-dark" : "vs-light"}
            language={selectedOption.value}
            value={code}
            onChange={(e) => setCode(e)}
          />
        </div>

        <div
          className={`right overflow-scroll !p-[10px] w-[50%] h-[101%] 
          ${theme === "dark" ? "bg-zinc-900 text-white" : "bg-white text-black"}`}
        >
          <div className="topTab border-b border-t border-[#27272a] flex items-center h-[60px]">
            <p className="font-[700] text-[17px]">Response</p>
          </div>

          {loading && <RingLoader color="#9333ea" />}
          <Markdown>{response}</Markdown>
        </div>
      </div>
    </>
  );
};

export default App;
