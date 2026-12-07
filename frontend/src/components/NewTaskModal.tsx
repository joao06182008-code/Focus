import React, { useState } from 'react';
import { X, Sparkles, Clock } from 'lucide-react';
import { StudyTask } from '../types';
import { simplifyContentOffline } from '../engine/offlineStudyEngine';

interface NewTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTask: (task: StudyTask) => void;
}

const SUBJECT_OPTIONS = [
  'Cálculo II',
  'Topografia',
  'Química Analítica',
  'Ciência do Solo',
  'Física & Hidrologia',
  'Agrometeorologia',
  'Outra Disciplina'
];

export const NewTaskModal: React.FC<NewTaskModalProps> = ({ isOpen, onClose, onCreateTask }) => {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Cálculo II');
  const [alarmTime, setAlarmTime] = useState('15:00');
  const [estimatedMinutes, setEstimatedMinutes] = useState(15);
  const [rawNotes, setRawNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Gera automaticamente introdução leve, resumo e micro-passo usando nosso motor offline!
    const sourceText = rawNotes.trim() ? `${title}. ${rawNotes}` : title;
    const generated = simplifyContentOffline(sourceText, subject);

    const newTask: StudyTask = {
      id: `task-${Date.now()}`,
      title: title.trim(),
      subject,
      alarmTime,
      alarmEnabled: true,
      completed: false,
      microIntro: generated.icebreakerIntro,
      summaryPoints: generated.bulletSummary.slice(0, 3),
      firstMicroStep: generated.microSteps[0] || `Abra o material de "${title.trim()}" e leia só o primeiro parágrafo por 2 minutos.`,
      estimatedMinutes,
      ignitionCount: 0
    };

    onCreateTask(newTask);
    setTitle('');
    setRawNotes('');
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="new-task-title">
      <div className="bottom-sheet">
        <div className="sheet-header">
          <div>
            <h3 id="new-task-title">Nova Tarefa Sem Peso</h3>
            <p className="sheet-subtitle">O app gera a introdução leve e o 1º micro-passo offline</p>
          </div>
          <button className="icon-close-btn" onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="sheet-form">
          <label className="field-label">
            O que você pretende estudar?
            <input
              type="text"
              className="text-input"
              placeholder="Ex: Hidrostática, Lista de Derivadas, Curvas de nível..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>

          <div className="form-row-2">
            <label className="field-label">
              Disciplina
              <select
                className="select-input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                {SUBJECT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="field-label">
              Alarme Leve
              <div className="time-input-wrap">
                <Clock size={14} />
                <input
                  type="time"
                  className="time-input"
                  value={alarmTime}
                  onChange={(e) => setAlarmTime(e.target.value)}
                />
              </div>
            </label>
          </div>

          <label className="field-label">
            Meta base de tempo: <strong>{estimatedMinutes} min</strong>
            <input
              type="range"
              min={5}
              max={45}
              step={5}
              value={estimatedMinutes}
              onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
              className="range-slider"
            />
          </label>

          <label className="field-label">
            Texto da aula / anotações (opcional — para gerar resumo automático)
            <textarea
              className="textarea-input"
              rows={3}
              placeholder="Cole aqui um trecho do slide ou deixe em branco para gerar pelo tema..."
              value={rawNotes}
              onChange={(e) => setRawNotes(e.target.value)}
            />
          </label>

          <button type="submit" className="btn-primary-ignition full-w">
            <Sparkles size={17} />
            <span>Criar com Introdução & Alarme</span>
          </button>
        </form>
      </div>
    </div>
  );
};
