import React, { useState } from 'react';
import {
  Sparkles,
  FileText,
  Eye,
  EyeOff,
  CalendarPlus,
  Check,
  BookOpenCheck
} from 'lucide-react';
import { SimplifiedNote, StudyTask } from '../types';
import { SAMPLE_CLASS_TEXTS, simplifyContentOffline } from '../engine/offlineStudyEngine';

interface SimplificarTabProps {
  notes: SimplifiedNote[];
  onSaveNote: (note: SimplifiedNote) => void;
  onScheduleFromNote: (task: StudyTask) => void;
}

const QUICK_TOPIC_CHIPS = [
  { label: 'Curvas de Nível (Topografia)', text: 'Topografia curvas de nivel e declividade', subject: 'Topografia' },
  { label: 'Integrais Duplas (Cálculo II)', text: 'Calculo integrais duplas e area sob a curva', subject: 'Cálculo II' },
  { label: 'pH e Acidez (Química)', text: 'Quimica pH equilibrio acido base e calagem', subject: 'Química Analítica' },
  { label: 'Hidrostática (Física)', text: 'Hidrostatica pressao teorema de stevin e vazao', subject: 'Física & Hidrologia' }
];

export const SimplificarTab: React.FC<SimplificarTabProps> = ({
  notes,
  onSaveNote,
  onScheduleFromNote
}) => {
  const [inputText, setInputText] = useState('');
  const [subject, setSubject] = useState('Eng. Agrícola & Geral');
  const [activeNote, setActiveNote] = useState<SimplifiedNote | null>(notes[0] || null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [scheduledToast, setScheduledToast] = useState(false);

  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;

  const handleGenerate = (customText?: string, customSubject?: string) => {
    const raw = (customText ?? inputText).trim();
    if (!raw) return;
    const subj = customSubject ?? subject;
    const result = simplifyContentOffline(raw, subj);
    onSaveNote(result);
    setActiveNote(result);
    setShowAnswer(false);
    setScheduledToast(false);
  };

  const handleLoadSampleText = (sample: { label: string; subject: string; content: string }) => {
    setSubject(sample.subject);
    setInputText(sample.content);
    const result = simplifyContentOffline(sample.content, sample.subject);
    onSaveNote(result);
    setActiveNote(result);
    setShowAnswer(false);
    setScheduledToast(false);
  };

  const handleTurnIntoTask = (note: SimplifiedNote) => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 30);
    const alarmStr = now.toTimeString().slice(0, 5);

    const newTask: StudyTask = {
      id: `task-from-note-${Date.now()}`,
      title: note.title.replace(/^Resumo Leve:\s*/i, ''),
      subject: note.subject,
      alarmTime: alarmStr,
      alarmEnabled: true,
      completed: false,
      microIntro: note.icebreakerIntro,
      summaryPoints: note.bulletSummary.slice(0, 3),
      firstMicroStep: note.microSteps[0] || 'Leia a introdução quebra-gelo por 2 minutos.',
      estimatedMinutes: 15,
      ignitionCount: 0
    };

    onScheduleFromNote(newTask);
    setScheduledToast(true);
    window.setTimeout(() => setScheduledToast(false), 3500);
  };

  return (
    <div className="tab-scroll-content">
      <div className="destrava-header">
        <span className="kicker-badge">MOTOR 100% LOCAL / OFFLINE</span>
        <h1 className="screen-title">Simplificador & Resumos</h1>
        <p className="screen-subtitle">
          Cole um texto pesado da aula ou escolha um tema: o app cria uma introdução simples, resumo enxuto e micro-passos para reduzir seu desgaste.
        </p>
      </div>

      {/* Atalhos Rápidos de Teste */}
      <div className="samples-box">
        <span className="samples-title">Testar em 1 toque (apostilas ou temas):</span>
        <div className="sample-chips-scroll">
          {SAMPLE_CLASS_TEXTS.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              className="sample-chip doc"
              onClick={() => handleLoadSampleText(sample)}
            >
              <FileText size={13} />
              <span>{sample.label}</span>
            </button>
          ))}
          {QUICK_TOPIC_CHIPS.map((chip, idx) => (
            <button
              key={`q-${idx}`}
              type="button"
              className="sample-chip"
              onClick={() => {
                setSubject(chip.subject);
                setInputText(chip.label);
                handleGenerate(chip.text, chip.subject);
              }}
            >
              <Sparkles size={12} />
              <span>{chip.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Caixa de Entrada Offline */}
      <section className="simplifier-input-card">
        <div className="input-top-bar">
          <input
            type="text"
            className="subject-inline-input"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Disciplina (ex: Topografia)"
            aria-label="Disciplina"
          />
          <span className="word-counter">{wordCount} palavras</span>
        </div>

        <textarea
          className="textarea-input main-paste"
          rows={4}
          placeholder="Cole aqui o texto da apostila/slide OU digite só o assunto que está difícil começar..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        <div className="simplifier-btn-row">
          {inputText && (
            <button
              type="button"
              className="btn-clear-text"
              onClick={() => setInputText('')}
            >
              Limpar
            </button>
          )}
          <button
            type="button"
            className="btn-primary-ignition flex-1"
            onClick={() => handleGenerate()}
            disabled={!inputText.trim()}
          >
            <Sparkles size={17} />
            <span>Simplificar & Introduzir</span>
          </button>
        </div>
      </section>

      {/* Resultado Simplificado Ativo */}
      {activeNote && (
        <section className="note-result-card">
          <div className="note-result-header">
            <div>
              <span className="subject-tag">{activeNote.subject}</span>
              <h2 className="note-result-title">{activeNote.title}</h2>
            </div>
            <div className="reduction-badge">
              <strong>-{activeNote.reductionPercent}%</strong>
              <span>~{activeNote.savedMinutes} min poupados</span>
            </div>
          </div>

          <div className="note-section intro-highlight">
            <h3>🌱 Introdução Leve (Quebra-Gelo)</h3>
            <p>{activeNote.icebreakerIntro}</p>
          </div>

          <div className="note-section">
            <h3>📌 Resumo Direto</h3>
            <ul className="clean-bullets">
              {activeNote.bulletSummary.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {activeNote.keyTerms.length > 0 && (
            <div className="note-section">
              <h3>🔑 Conceitos-Chave Descomplicados</h3>
              <div className="key-terms-grid">
                {activeNote.keyTerms.map((kt, i) => (
                  <div key={i} className="key-term-item">
                    <strong>{kt.term}:</strong> <span>{kt.meaning}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="note-section">
            <h3>👣 Como Estudar Sem Sobrecarga</h3>
            <ol className="micro-steps-list">
              {activeNote.microSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          {/* Flashcard Rápido de Fixação */}
          <div className="flashcard-box">
            <div className="flashcard-top">
              <span>🧠 Check Rápido de Fixação</span>
              <button
                type="button"
                className="reveal-btn"
                onClick={() => setShowAnswer((prev) => !prev)}
              >
                {showAnswer ? <EyeOff size={14} /> : <Eye size={14} />}
                <span>{showAnswer ? 'Ocultar' : 'Ver Resposta'}</span>
              </button>
            </div>
            <p className="flashcard-q">{activeNote.quickQuestion.question}</p>
            {showAnswer && <p className="flashcard-a">✓ {activeNote.quickQuestion.answer}</p>}
          </div>

          <button
            type="button"
            className={`btn-secondary-soft full-w ${scheduledToast ? 'success-state' : ''}`}
            onClick={() => handleTurnIntoTask(activeNote)}
          >
            {scheduledToast ? <Check size={16} /> : <CalendarPlus size={16} />}
            <span>
              {scheduledToast
                ? 'Adicionado à Agenda de Hoje com Alarme!'
                : 'Transformar em Tarefa com Alarme Leve'}
            </span>
          </button>
        </section>
      )}

      {/* Histórico de Resumos Salvos Offline */}
      {notes.length > 1 && (
        <section className="saved-notes-section">
          <h3 className="subsection-heading">
            <BookOpenCheck size={16} />
            <span>Seus Resumos Salvos Offline ({notes.length})</span>
          </h3>
          <div className="saved-notes-list">
            {notes.map((n) => (
              <button
                key={n.id}
                type="button"
                className={`saved-note-row ${activeNote?.id === n.id ? 'selected' : ''}`}
                onClick={() => {
                  setActiveNote(n);
                  setShowAnswer(false);
                }}
              >
                <div>
                  <strong>{n.title}</strong>
                  <span>
                    {n.subject} • -{n.reductionPercent}% leitura
                  </span>
                </div>
                <span className="saved-time">{n.createdAt}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
