import { useEffect, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

const commands = [
  ['npm run dev', 'Start dev server'],
  ['npm run build', 'Build for production'],
  ['npm test', 'Run tests'],
  ['npm run lint', 'Check code style']
];

export default function Commands() {
  const [feedback, setFeedback] = useState();
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(undefined), 2000);
    return () => clearTimeout(timer);
  }, [feedback]);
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
        <div className="command" key={command}>
          <code>{command}</code>
          <span aria-live="polite">
            {feedback?.command === command ? (feedback.success ? 'Copied!' : 'Copy failed') : description}
          </span>
          <button aria-label={'Copy ' + command} onClick={() => copy(command)}>
            {feedback?.command === command && feedback.success ? <Check /> : <Copy />}
          </button>
        </div>
      ))}
    </section>
  );
}
