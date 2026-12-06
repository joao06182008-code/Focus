import React, { useState } from 'react';
import {
  BatteryLow,
  BatteryMedium,
  Flame,
  Zap,
  Bell,
  BellOff,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Plus,
  BellRing,
  Trash2
} from 'lucide-react';
import { EnergyLevel, StudyTask } from '../types';
import { getAdaptedMinutes } from '../data/initialData';

interface TodayTabProps {
  userName: string;
  userCourse: string;
  energy: EnergyLevel;
  onChangeEnergy: (level: EnergyLevel) => void;
  tasks: StudyTask[];
  onToggleComplete: (taskId: string) => void;
  onToggleAlarm: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onLaunchDestrava: (task: StudyTask) => void;
  onTriggerAlarmPreview: (task: StudyTask) => void;
  onOpenNewTaskModal: () => void;
}

export const TodayTab: React.FC<TodayTabProps> = ({
  userName,
  userCourse,
  energy,
  onChangeEnergy,
  tasks,
  onToggleComplete,
  onToggleAlarm,
  onDeleteTask,
  onLaunchDestrava,
  onTriggerAlarmPreview,
  onOpenNewTaskModal
}) => {
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(tasks[0]?.id || null);

  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedCount = tasks.length - pendingTasks.length;
  const firstName = userName.split(' ')[0] || 'Estudante';

  const energyDescriptions: Record<EnergyLevel, string> = {
    low: 'Modo Leve ativo: reduzimos as metas para 5–7 min focados só em introdução e resumo, diminuindo seu desgaste físico e mental.',
    normal: 'Ritmo equilibrado: blocos curtos de 15–20 min com quebra-gelo antes de cada matéria para não travar.',
    high: 'Bateria cheia: aproveite para encarar primeiro a disciplina mais densa com sessões completas.'
  };

  return (
    <div className="tab-scroll-content">
      {/* Saudação + Contexto do Estudante */}
      <section className="hero-greeting-card">
        <div className="greeting-top">
          <div>
            <span className="course-chip">{userCourse}</span>
            <h1 className="greeting-title">Olá, {firstName} 👋</h1>
          </div>
          <div className="progress-mini-pill" title="Tarefas concluídas hoje">
            <strong>{completedCount}/{tasks.length}</strong>
            <span>feitas</span>
          </div>
        </div>

        {/* Termômetro de Energia Mental */}
        <div className="energy-selector-box">
          <div className="energy-label-row">
            <span>Como está seu desgaste agora?</span>
          </div>
          <div className="energy-pills" role="radiogroup" aria-label="Nível de energia">
            <button
              type="button"
              className={`energy-pill ${energy === 'low' ? 'active low' : ''}`}
              onClick={() => onChangeEnergy('low')}
            >
              <BatteryLow size={15} />
              <span>Cansado</span>
            </button>
            <button
              type="button"
              className={`energy-pill ${energy === 'normal' ? 'active normal' : ''}`}
              onClick={() => onChangeEnergy('normal')}
            >
              <BatteryMedium size={15} />
              <span>Normal</span>
            </button>
            <button
              type="button"
              className={`energy-pill ${energy === 'high' ? 'active high' : ''}`}
              onClick={() => onChangeEnergy('high')}
            >
              <Flame size={15} />
              <span>Disposto</span>
            </button>
          </div>
          <p className="energy-helper-text">{energyDescriptions[energy]}</p>
        </div>
      </section>

      {/* Botão SOS Anti-Procrastinação */}
      {pendingTasks.length > 0 && (
        <section className="sos-procrastination-banner">
          <div className="sos-text">
            <span className="sos-kicker">TRAVOU PENSANDO OU ENROLANDO?</span>
            <h2>Não tente estudar tudo agora.</h2>
            <p>
              Quebre a inércia com <strong>2 minutos guiados</strong> e uma introdução mastigada de{' '}
              <em>{pendingTasks[0].subject}</em>.
            </p>
          </div>
          <button
            type="button"
            className="btn-sos-start"
            onClick={() => onLaunchDestrava(pendingTasks[0])}
          >
            <Zap size={17} />
            <span>Me Destrava em 2 Min</span>
          </button>
        </section>
      )}

      {/* Cabeçalho da Agenda Unificada de Alarmes */}
      <div className="section-header-row">
        <div>
          <h2 className="section-title">Agenda & Alarmes Leves</h2>
          <p className="section-sub">Substitui vários alarmes soltos por lembretes com resumo</p>
        </div>
        <button type="button" className="btn-add-mini" onClick={onOpenNewTaskModal}>
          <Plus size={16} />
          <span>Nova</span>
        </button>
      </div>

      {/* Lista de Tarefas */}
      <div className="task-list">
        {tasks.map((task) => {
          const isExpanded = expandedTaskId === task.id;
          const adaptedMin = getAdaptedMinutes(task.estimatedMinutes, energy);

          return (
            <article
              key={task.id}
              className={`task-card ${task.completed ? 'is-completed' : ''}`}
            >
              <div className="task-card-main">
                <button
                  type="button"
                  className="check-btn"
                  onClick={() => onToggleComplete(task.id)}
                  aria-label={task.completed ? 'Desmarcar tarefa' : 'Concluir tarefa'}
                >
                  {task.completed ? (
                    <CheckCircle2 size={22} className="check-icon done" />
                  ) : (
                    <Circle size={22} className="check-icon" />
                  )}
                </button>

                <div
                  className="task-info"
                  onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                >
                  <div className="task-meta-top">
                    <span className="subject-tag">{task.subject}</span>
                    <span className={`duration-tag ${energy === 'low' ? 'light-mode' : ''}`}>
                      {adaptedMin} min {energy === 'low' ? '(Modo Leve)' : ''}
                    </span>
                  </div>
                  <h3 className="task-title">{task.title}</h3>
                </div>

                <button
                  type="button"
                  className={`alarm-chip-btn ${task.alarmEnabled ? 'on' : 'off'}`}
                  onClick={() => onToggleAlarm(task.id)}
                  title={task.alarmEnabled ? 'Desativar alarme' : 'Ativar alarme'}
                >
                  {task.alarmEnabled ? <Bell size={13} /> : <BellOff size={13} />}
                  <span>{task.alarmTime}</span>
                </button>
              </div>

              {/* Barra inferior de ações rápidas da tarefa */}
              <div className="task-card-footer">
                <button
                  type="button"
                  className="task-expand-btn"
                  onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                >
                  <span>{isExpanded ? 'Ocultar resumo' : 'Ver introdução & resumo'}</span>
                  {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>

                <div className="task-quick-btns">
                  {!task.completed && (
                    <>
                      <button
                        type="button"
                        className="chip-action preview-alarm"
                        onClick={() => onTriggerAlarmPreview(task)}
                        title="Simular como o Alarme de Ignição toca no celular"
                      >
                        <BellRing size={13} />
                        <span>Testar Alarme</span>
                      </button>
                      <button
                        type="button"
                        className="chip-action start-2m"
                        onClick={() => onLaunchDestrava(task)}
                      >
                        <Zap size={13} />
                        <span>2 min</span>
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    className="chip-icon-delete"
                    onClick={() => onDeleteTask(task.id)}
                    aria-label="Remover tarefa"
                    title="Remover tarefa"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {/* Conteúdo Expandido: Introdução Leve + Resumo + 1º Passo */}
              {isExpanded && (
                <div className="task-expanded-drawer">
                  <div className="drawer-intro">
                    <strong>🌱 Introdução rápida:</strong>
                    <p>{task.microIntro}</p>
                  </div>

                  <div className="drawer-summary">
                    <strong>📌 Resumo simplificado:</strong>
                    <ul>
                      {task.summaryPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="drawer-first-step">
                    <strong>👣 Primeiro passo zero atrito:</strong>
                    <p>{task.firstMicroStep}</p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
