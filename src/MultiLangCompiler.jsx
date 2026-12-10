import { useState } from "react";
import { LoaderCircle, Play, RotateCcw, Terminal } from "lucide-react";

const languageConfig = {
  python: { label: "Python 3", piston: "python", version: "3.10.0" },
  java: { label: "Java", piston: "java", version: "15.0.2" },
  cpp: { label: "C++", piston: "c++", version: "10.2.0" },
  bash: { label: "Bash / Cloud CLI", piston: "bash", version: "5.2.0" },
};

function simulate(experiment, language) {
  return [
    "OFFLINE LAB SIMULATION",
    `Experiment ${String(experiment.id).padStart(2, "0")} · ${languageConfig[language].label}`,
    "This preview does not execute your edited source code.",
    `Lab objective: ${experiment.title}`,
    `Architecture: ${experiment.architecture.join(" → ")}`,
    "",
    "Connect to the compiler service and run again to execute your source.",
  ].join("\n");
}

export default function MultiLangCompiler({ experiment }) {
  const [language, setLanguage] = useState("python");
  const [sources, setSources] = useState(experiment.starter);
  const [output, setOutput] = useState("Choose a language, review the starter program, then run it.");
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState("");

  const runCode = async () => {
    setRunning(true);
    setRunError("");
    setOutput("Connecting to Piston compiler…");
    const source = language === "java"
      ? sources[language].replace(/\bclass\s+[A-Za-z_$][\w$]*/, "class Main")
      : ["cpp", "bash"].includes(language)
        ? sources[language].replaceAll("\\\\n", "\\n")
        : sources[language];
    try {
      const response = await fetch("https://emkc.org/api/v2/piston/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: languageConfig[language].piston,
          version: languageConfig[language].version,
          files: [{ name: language === "java" ? "Main.java" : language === "cpp" ? "main.cpp" : language === "bash" ? "main.sh" : "main.py", content: source }],
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error(`Compiler service returned HTTP ${response.status}.`);
      const result = await response.json();
      if (result.message) throw new Error(result.message);
      const streams = [result.run?.stdout, result.run?.stderr, result.compile?.stderr].filter(Boolean).join("\n");
      setOutput(streams || `Program finished with exit code ${result.run?.code ?? 0} and no output.`);
    } catch (error) {
      setOutput(simulate(experiment, language));
      setRunError(error instanceof Error ? `Compiler unavailable: ${error.message}` : "Compiler unavailable. Showing the offline lab simulation.");
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="compiler" aria-label={`Code editor for experiment ${experiment.id}`}>
      <div className="compiler-header"><div><Terminal size={16} /><strong>LAB CONSOLE</strong><span>EXPERIMENT {String(experiment.id).padStart(2, "0")}</span></div>
        <div className="compiler-controls">
          <label className="sr-only" htmlFor={`language-${experiment.id}`}>Choose programming language</label>
          <select id={`language-${experiment.id}`} value={language} onChange={(event) => { setLanguage(event.target.value); setOutput("Choose a language, review the starter program, then run it."); setRunError(""); }}>
            {Object.entries(languageConfig).map(([key, item]) => <option value={key} key={key}>{item.label}</option>)}
          </select>
          <button type="button" className="run-button" onClick={runCode} disabled={running}>{running ? <LoaderCircle className="spin" size={15} /> : <Play size={14} fill="currentColor" />} {running ? "Running" : "Run code"}</button>
        </div>
      </div>
      <div className="compiler-panes">
        <div className="editor-pane"><div className="pane-label"><span>EDITOR</span><button type="button" onClick={() => { setSources((current) => ({ ...current, [language]: experiment.starter[language] })); setOutput("Starter code restored."); }} aria-label="Restore starter code"><RotateCcw size={13} /> Reset</button></div>
          <textarea spellCheck="false" aria-label="Source code editor" value={sources[language]} onChange={(event) => setSources((current) => ({ ...current, [language]: event.target.value }))} />
        </div>
        <div className="output-pane"><div className="pane-label"><span>OUTPUT</span><span className="console-light" /></div><pre aria-live="polite">{output}</pre>{runError && <p className="compiler-error" role="status">{runError} Offline simulation is shown above.</p>}</div>
      </div>
      <p className="compiler-disclosure">Running code sends the source you enter to the Piston API (emkc.org). If it is unavailable, this console switches to a clearly labeled offline simulation.</p>
    </div>
  );
}
