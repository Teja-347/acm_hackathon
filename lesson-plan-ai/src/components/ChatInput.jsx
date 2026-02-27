import { useState } from "react";

function ChatInput({ onSend }) {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [grade, setGrade] = useState("");
  const [duration, setDuration] = useState("");
  const [loading, setLoading] = useState(false);

  const canSend = subject.trim() && topic.trim() && grade.trim() && duration.trim() && !loading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSend) return;

    setLoading(true);
    await onSend({
      subject: subject.trim(),
      topic: topic.trim(),
      grade: grade.trim(),
      duration: duration.trim(),
    });
    setSubject("");
    setTopic("");
    setGrade("");
    setDuration("");
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="input-area">
      <form className="input-bar" onSubmit={handleSubmit}>
        <div className="input-bar__fields">
          <input
            className="input-bar__field"
            type="text"
            placeholder="Subject (e.g., Math)"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <input
            className="input-bar__field"
            type="text"
            placeholder="Topic (e.g., Fractions)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <input
            className="input-bar__field"
            type="text"
            placeholder="Grade (e.g., 5)"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <input
            className="input-bar__field"
            type="text"
            placeholder="Duration (e.g., 40 min)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
        </div>
        <button
          className="input-bar__send"
          type="submit"
          disabled={!canSend}
          title="Generate lesson plan"
        >
          {loading ? (
            <div className="send-spinner"></div>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </form>
      <p className="input-area__disclaimer">
        EduGenie generates lesson plans using AI. Always review content before classroom use.
      </p>
    </div>
  );
}

export default ChatInput;
