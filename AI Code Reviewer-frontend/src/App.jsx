import { useState } from "react";
import ReactMarkdown from "react-markdown";
function App() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function reviewCode() {
    if (!code.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BASE_URL}/api/review`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code,
            language,
          }),
        },
      );
      const data = await response.json();
      console.log(data);
      const text = data.content[0].text;
      setResult(text);
    } catch (error) {
      console.log(error);
      setResult("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-gray-950 min-h-screen">
      <div className="container max-w-3xl mx-auto p-8 ">
        <h1 className="text-center text-2xl md:text-4xl font-bold text-white mb-10">
          AI Code Reviewer
        </h1>
        <label className="text-gray-400 text-sm mb-2 block">
          Select Language
        </label>
        <select
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-gray-800 text-white p-2 rounded-lg w-full mb-7"
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="typescript">TypeScript</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
          <option value="other">Other</option>
        </select>

        <label className="text-gray-400 text-sm mb-2 block">
          Paste your code here
        </label>
        <textarea
          onChange={(e) => setCode(e.target.value)}
          value={code}
          className="h-64 font-mono bg-gray-800 text-white w-full max-w-3xl p-3 mb-2"
        ></textarea>
        <button
          onClick={reviewCode}
          className="rounded-2xl w-full bg-blue-500 hover:cursor-pointer hover:bg-blue-700 px-6 py-2 font-semibold text-white mx-auto"
        >
          {loading ? "Reviewing..." : "Review Code"}
        </button>
        {result && (
          <div className="result-div bg-gray-800 text-white p-6 rounded-xl mt-6 min-h-32">
            <ReactMarkdown>{result}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
