import React from 'react';
import { BellRing, Zap, BookOpen, Clock, X } from 'lucide-react';
import { StudyTask } from '../types';

interface AlarmOverlayModalProps {
  task: StudyTask | null;
  onStartTwoMin: (task: StudyTask) => void;
  onReadSummaryOnly: (task: StudyTask) => void;
  onSnooze: (task: StudyTask) => void;
  onClose: () => void;
}

export const AlarmOverlayModal: React.FC<AlarmOverlayModalProps> = ({
  task,
  onStartTwoMin,
  onReadSummaryOnly,
  onSnooze,
  onClose
}) => {
  if (!task) return null;

  return (
    <div className="modal-backdrop alarm-backdrop" role="dialog" aria-modal="true" aria-labelledby="alarm-title">
      <div className="alarm-sheet">
        <button className="icon-close-btn" onClick={onClose} aria-label="Fechar alarme">
          <X size={18} />
        </button>

        <div className="alarm-pulse-badge">
          <BellRing size={18} className="ring-anim" />
          <span>Alarme de Ignição • {task.alarmTime}</span>
        </div>

        <span className="subject-pill">{task.subject}</span>
        <h2 id="alarm-title" className="alarm-heading">
          {task.title}
        </h2>
        <p className="alarm-reassurance">
          Sem pressão de estudar horas agora. Veja só esta introdução leve para não travar pensando:
        </p>

        <div className="alarm-intro-box">
          <div className="alarm-box-label">🌱 Quebra-gelo de 20 segundos</div>
          <p>{task.microIntro}</p>
        </div>

        <div className="alarm-step-box">
          <div className="alarm-box-label">👣 Seu único primeiro passo agora</div>
          <p>{task.firstMicroStep}</p>
        </div>

        <div className="alarm-actions">
          <button
            className="btn-primary-ignition"
            onClick={() => onStartTwoMin(task)}
          >
            <Zap size={18} />
            <span>Começar Só 2 Minutos Agora</span>
          </button>

          <button
            className="btn-secondary-soft"
            onClick={() => onReadSummaryOnly(task)}
          >
            <BookOpen size={16} />
            <span>Ler Só os 3 Pontos do Resumo (1 min)</span>
          </button>

          <button
            className="btn-ghost-snooze"
            onClick={() => onSnooze(task)}
          >
            <Clock size={15} />
            <span>Respirar e adiar +10 min sem culpa</span>
          </button>
        </div>
      </div>
    </div>
  );
};
