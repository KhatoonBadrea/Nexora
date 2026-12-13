import { useCallback, useEffect, useState } from 'react';
import NexoraWelcomeAnimation from '../NexoraWelcomeAnimation/NexoraWelcomeAnimation';
import './WelcomeGate.css';

/* Module scope: language/theme switches and route changes never replay the intro. */
let introDone = false;

const skipIntro = () =>
  introDone || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function WelcomeGate({ skipLabel = 'تخطي', children }) {
  const [stage, setStage] = useState(() => (skipIntro() ? 'done' : 'intro'));

  const leave = useCallback(() => {
    introDone = true;
    setStage((current) => (current === 'intro' ? 'leaving' : current));
  }, []);

  useEffect(() => {
    if (stage !== 'leaving') return undefined;
    const timer = setTimeout(() => setStage('done'), 400);
    return () => clearTimeout(timer);
  }, [stage]);

  return (
    <div className="nxg" data-stage={stage}>
      {stage !== 'done' && (
        <div className="nxg__intro">
          <NexoraWelcomeAnimation onComplete={leave} />
          <button type="button" className="nxg__skip" onClick={leave}>{skipLabel}</button>
        </div>
      )}
      {children}
    </div>
  );
}