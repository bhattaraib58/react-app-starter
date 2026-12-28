import { useEffect, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

import styles from 'components/common/Commands/Commands.module.css';

const commands = [
  ['npm run dev', 'Start dev server'],
  ['npm run build', 'Build for production'],
  ['npm test', 'Run tests'],
  ['npm run lint', 'Check code style']
];

/**
 * Display npm commands with a copy button for each command.
 *
 * @returns {React.JSX.Element} The command list with temporary clipboard feedback.
 */
export default function Commands() {
  const [feedback, setFeedback] = useState();
  const feedbackMessage = feedback?.success ? 'Copied!' : 'Copy failed';

  useEffect(() => {
    if (!feedback) {
      return;
    }

    const timer = setTimeout(() => setFeedback(undefined), 2000);

    return () => clearTimeout(timer);
  }, [feedback]);

  /**
   * Copy a command to the clipboard and mark its row with the result.
   *
   * @param {string} command - Command text without the shell prompt.
   * @returns {Promise<void>} Resolves after recording the clipboard operation's success or failure.
   */
  async function copy(command) {
    try {
      await navigator.clipboard.writeText(command);
      setFeedback({ command, success: true });
    } catch {
      setFeedback({ command, success: false });
    }
  }

  return (
    <section>
      <div className="heading">
        <Terminal />
        <h2>Quick commands</h2>
      </div>
      {commands.map(([command, description]) => (
        <div className={styles.command} key={command}>
          <code>{command}</code>
          <span aria-live="polite">{feedback?.command === command ? feedbackMessage : description}</span>
          <button aria-label={'Copy ' + command} onClick={() => copy(command)}>
            {feedback?.command === command && feedback.success ? <Check /> : <Copy />}
          </button>
        </div>
      ))}
    </section>
  );
}
