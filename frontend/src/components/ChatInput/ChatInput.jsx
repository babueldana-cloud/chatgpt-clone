import { useState } from "react";
import { Plus, ArrowUp, Mic } from "lucide-react";
import styles from "./ChatInput.module.css";

function ChatInput({ handleSubmit, isLoading }) {
  const [input, setInput] = useState("");

  function submitHandler(e) {
    e.preventDefault();

    if (!input.trim() || isLoading) return;

    handleSubmit(input);
    setInput("");
  }

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={submitHandler}>
        <div className={styles.icon}>
          <Plus size={20} />
        </div>

        <input
          className={styles.input}
          placeholder="Ask anything"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
        />

        {input.trim() ? (
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={isLoading}
          >
            <ArrowUp size={18} />
          </button>
        ) : (
          <button type="button" className={styles.submitBtn}>
            <Mic size={18} />
          </button>
        )}
      </form>
    </div>
  );
}

export default ChatInput;
