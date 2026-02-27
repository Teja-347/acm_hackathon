import { useState } from "react";
import axios from "axios";

function LessonForm() {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [grade, setGrade] = useState("");
  const [duration, setDuration] = useState("");
  const [result, setResult] = useState("");

  const generateLesson = async () => {
    if (!subject || !topic || !grade || !duration) return;

    setResult("Generating...");

    const response = await axios.post("http://localhost:5000/generate", {
      subject,
      topic,
      grade,
      duration,
    });

    setResult(response.data.output);
  };

  return (
    <>
      {/* Gemini Style Input Row */}
      <div className="prompt-box fade-in">
        <input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          placeholder="Topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <input
          placeholder="Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />

        <input
          placeholder="Duration"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        <button className="prompt-btn" onClick={generateLesson}>
          Generate
        </button>
      </div>

      {/* Output */}
      {result && (
        <div className="output-card fade-in">
          {result}
        </div>
      )}
    </>
  );
}

export default LessonForm;