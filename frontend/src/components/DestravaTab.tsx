import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Volume2,
  VolumeX,
  CloudRain,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { AmbientSoundMode, StudyTask } from '../types';
import { audioEngine } from '../engine/audioEngine';

interface DestravaTabProps {
  tasks: StudyTask[];
  selectedTaskId: string | null;
  onSelectTask: (taskId: string) => void;
  onSessionVictory: (taskId: string, minutesCompleted: number, markTaskDone: boolean) => void;
}

export const DestravaTab: React.FC<DestravaTabProps> = ({
  tasks,
  selectedTaskId,
  onSelectTask,
  onSessionVictory
}) => {
  const availableTasks = tasks.filter((t) => !t.completed);
  const currentTask =
    tasks.find((t) => t.id === selectedTaskId) || availableTasks[0] || tasks[0] || null;

  const [presetMinutes, setPresetMinutes] = useState<number>(2);
  const [secondsLeft, setSecondsLeft] = useState<number>(120);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [stepChecked, setStepChecked] = useState<boolean>(false);
  const [justFinished, setJustFinished] = useState<boolean>(false);
  const [soundMode, setSoundMode] = useState<AmbientSoundMode>('off');

  useEffect(() => {
    setStepChecked(false);
    setJustFinished(false);
  }, [currentTask?.id]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setIsRunning(false);
          setJustFinished(true);
          audioEngine.stopAmbientSound();
          setSoundMode('off');
          audioEngine.playVictorySpark();
          if (currentTask) {
            onSessionVictory(currentTask.id, presetMinutes, false);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, currentTask, presetMinutes, onSessionVictory]);

  useEffect(() => {
    return () => {
      audioEngine.stopAmbientSound();
    };
  }, []);

  const handleSelectPreset = (mins: number) => {
    setIsRunning(false);
    setJustFinished(false);
    setPresetMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const toggleSound = (mode: AmbientSoundMode) => {
    const next = soundMode === mode ? 'off' : mode;
    setSoundMode(next);
    audioEngine.startAmbientSound(next);
  };

  const totalSeconds = presetMinutes * 60;
  const progress = totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;
  const minsDisplay = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secsDisplay = String(secondsLeft % 60).padStart(2, '0');

  const radius = 76;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  if (!currentTask) {
    return (
      <div className="tab-scroll-content">
        <div className="empty-card">
          <p>Nenhuma tarefa cadastrada. Crie uma na aba Hoje!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tab-scroll-content">
      <div className="destrava-header">
        <span className="kicker-badge">ANTI-PROCRASTINAÇÃO • REGRA DOS 2 MINUTOS</span>
        <h1 className="screen-title">Modo Destrava</h1>
        <p className="screen-subtitle">
          Quando você fica só pensando e não começa, o segredo é diminuir a largada para 2 minutos.
        </p>
      </div>

      {/* Seletor de Tarefa Alvo */}
      <label className="field-label compact">
        Qual tarefa vamos destravar agora?
        <select
          className="select-input"
          value={currentTask.id}
          onChange={(e) => onSelectTask(e.target.value)}
        >
          {tasks.map((t) => (
            <option key={t.id} value={t.id}>
              {t.completed ? '✓ ' : '• '}
              {t.subject} — {t.title}
            </option>
          ))}
        </select>
      </label>

      {/* Card do Timer Circular */}
      <section className="timer-arena-card">
        <div className="preset-pills">
          <button
            type="button"
            className={`preset-pill ${presetMinutes === 2 ? 'active' : ''}`}
            onClick={() => handleSelectPreset(2)}
          >
            ⚡ Ignição 2 min
          </button>
          <button
            type="button"
            className={`preset-pill ${presetMinutes === 10 ? 'active' : ''}`}
            onClick={() => handleSelectPreset(10)}
          >
            🌿 Leve 10 min
          </button>
          <button
            type="button"
            className={`preset-pill ${presetMinutes === 20 ? 'active' : ''}`}
            onClick={() => handleSelectPreset(20)}
          >
            🎯 Bloco 20 min
          </button>
        </div>

        <div className="ring-wrapper">
          <svg className="progress-ring" width="184" height="184" viewBox="0 0 184 184">
            <circle
              className="ring-bg"
              cx="92"
              cy="92"
              r={radius}
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              className="ring-fill"
              cx="92"
              cy="92"
              r={radius}
              strokeWidth="10"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          <div className="ring-center-content">
            <span className="timer-digits">
              {minsDisplay}:{secsDisplay}
            </span>
            <span className="timer-caption">
              {isRunning
                ? 'Só foque no passo 1...'
                : justFinished
                ? 'Inércia vencida!'
                : 'Pronto para quebrar o gelo'}
            </span>
          </div>
        </div>

        {/* Controles do Timer */}
        {!justFinished ? (
          <div className="timer-controls-row">
            <button
              type="button"
              className="btn-timer-main"
              onClick={() => setIsRunning((prev) => !prev)}
            >
              {isRunning ? <Pause size={18} /> : <Play size={18} />}
              <span>{isRunning ? 'Pausar' : 'Iniciar Agora'}</span>
            </button>
            <button
              type="button"
              className="btn-timer-icon"
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(presetMinutes * 60);
              }}
              aria-label="Reiniciar cronômetro"
              title="Reiniciar"
            >
              <RotateCcw size={17} />
            </button>
          </div>
        ) : (
          <div className="victory-inline-box">
            <p className="victory-inline-title">
              🎉 Boa! Você saiu do zero e venceu a procrastinação!
            </p>
            <div className="victory-inline-btns">
              <button
                type="button"
                className="btn-primary-ignition"
                onClick={() => {
                  handleSelectPreset(10);
                  setIsRunning(true);
                }}
              >
                <span>Peguei embalo! +10 min</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="btn-secondary-soft"
                onClick={() => {
                  onSessionVictory(currentTask.id, 0, true);
                  setJustFinished(false);
                  setSecondsLeft(presetMinutes * 60);
                }}
              >
                <CheckCircle2 size={16} />
                <span>Concluir tarefa hoje</span>
              </button>
            </div>
          </div>
        )}

        {/* Áudio Ambiente 100% Offline */}
        <div className="ambient-bar">
          <span className="ambient-label">Som p/ abafar distrações:</span>
          <div className="ambient-chips">
            <button
              type="button"
              className={`ambient-chip ${soundMode === 'off' ? 'active' : ''}`}
              onClick={() => toggleSound('off')}
            >
              <VolumeX size={13} />
              <span>Silêncio</span>
            </button>
            <button
              type="button"
              className={`ambient-chip ${soundMode === 'brown' ? 'active' : ''}`}
              onClick={() => toggleSound('brown')}
            >
              <Volume2 size={13} />
              <span>Foco Suave</span>
            </button>
            <button
              type="button"
              className={`ambient-chip ${soundMode === 'rain' ? 'active' : ''}`}
              onClick={() => toggleSound('rain')}
            >
              <CloudRain size={13} />
              <span>Chuva</span>
            </button>
          </div>
        </div>
      </section>

      {/* Guia Mastigado da Tarefa (Introdução + Micro-passo + Resumo) */}
      <section className="guided-cards-stack">
        <div className="guided-card warm-intro">
          <div className="guided-card-head">
            <span>🌱 1. Introdução Quebra-Gelo</span>
          </div>
          <p>{currentTask.microIntro}</p>
        </div>

        <div
          className={`guided-card micro-step-check ${stepChecked ? 'checked' : ''}`}
          onClick={() => setStepChecked(!stepChecked)}
        >
          <div className="guided-card-head">
            <span>👣 2. Faça apenas este micro-passo</span>
            <span className="tap-hint">{stepChecked ? 'Feito! ✓' : 'Toque ao fazer'}</span>
          </div>
          <p>{currentTask.firstMicroStep}</p>
        </div>

        <div className="guided-card summary-support">
          <div className="guided-card-head">
            <span>📌 3. Resumo enxuto na mão (sem abrir PDF gigante)</span>
          </div>
          <ul className="clean-bullets">
            {currentTask.summaryPoints.map((pt, idx) => (
              <li key={idx}>{pt}</li>
            ))}
          </ul>

          {!justFinished && (
            <button
              type="button"
              className="btn-complete-early"
              onClick={() => {
                audioEngine.playVictorySpark();
                onSessionVictory(currentTask.id, Math.max(2, presetMinutes), true);
              }}
            >
              <Sparkles size={15} />
              <span>Já fiz e entendi! Concluir com incentivo</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
