import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  CalendarCheck2,
  Zap,
  Sparkles,
  Trophy,
  Moon,
  Sun,
  WifiOff,
  Smartphone,
  Maximize2,
  BellRing,
  Leaf
} from 'lucide-react';
import {
  ActiveTab,
  EnergyLevel,
  SimplifiedNote,
  StudyTask,
  UserStats
} from './types';
import {
  INITIAL_NOTES,
  INITIAL_STATS,
  INITIAL_TASKS
} from './data/initialData';
import { audioEngine } from './engine/audioEngine';
import { TodayTab } from './components/TodayTab';
import { DestravaTab } from './components/DestravaTab';
import { SimplificarTab } from './components/SimplificarTab';
import { EvolucaoTab } from './components/EvolucaoTab';
import { AlarmOverlayModal } from './components/AlarmOverlayModal';
import { NewTaskModal } from './components/NewTaskModal';

const STORAGE_KEY = 'focoleve_offline_v1';

interface PersistedState {
  tasks: StudyTask[];
  notes: SimplifiedNote[];
  stats: UserStats;
  energy: EnergyLevel;
  darkMode: boolean;
}

function loadPersistedState(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
}

export const App: React.FC = () => {
  const saved = loadPersistedState();

  const [activeTab, setActiveTab] = useState<ActiveTab>('hoje');
  const [tasks, setTasks] = useState<StudyTask[]>(saved?.tasks ?? INITIAL_TASKS);
  const [notes, setNotes] = useState<SimplifiedNote[]>(saved?.notes ?? INITIAL_NOTES);
  const [stats, setStats] = useState<UserStats>(saved?.stats ?? INITIAL_STATS);
  const [energy, setEnergy] = useState<EnergyLevel>(saved?.energy ?? 'normal');
  const [darkMode, setDarkMode] = useState<boolean>(saved?.darkMode ?? false);

  const [selectedDestravaTaskId, setSelectedDestravaTaskId] = useState<string | null>(
    (saved?.tasks ?? INITIAL_TASKS).find((t) => !t.completed)?.id ?? null
  );
  const [ringingTask, setRingingTask] = useState<StudyTask | null>(null);
  const [isNewTaskOpen, setIsNewTaskOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [phoneFrameMode, setPhoneFrameMode] = useState<boolean>(true);
  const [liveTime, setLiveTime] = useState<string>(() =>
    new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  );

  const lastTriggeredAlarmKey = useRef<string>('');

  // Persiste 100% localmente no dispositivo
  useEffect(() => {
    try {
      const payload: PersistedState = { tasks, notes, stats, energy, darkMode };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [tasks, notes, stats, energy, darkMode]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3400);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const fireMicroConfetti = useCallback(() => {
    try {
      confetti({
        particleCount: 42,
        spread: 60,
        origin: { y: 0.75 },
        colors: ['#16A34A', '#34D399', '#F59E0B', '#10B981']
      });
    } catch {
      // ignore if canvas unsupported
    }
  }, []);

  // Relógio em tempo real + verificador de Alarmes de Ignição
  useEffect(() => {
    const checkClock = () => {
      const nowStr = new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      });
      setLiveTime(nowStr);

      const dueTask = tasks.find(
        (t) => !t.completed && t.alarmEnabled && t.alarmTime === nowStr
      );
      if (dueTask) {
        const key = `${dueTask.id}-${nowStr}`;
        if (lastTriggeredAlarmKey.current !== key) {
          lastTriggeredAlarmKey.current = key;
          audioEngine.playGentleAlarmChime();
          setRingingTask(dueTask);
        }
      }
    };

    checkClock();
    const id = window.setInterval(checkClock, 10000);
    return () => window.clearInterval(id);
  }, [tasks]);

  const unlockBadgesHelper = (nextStats: UserStats): string[] => {
    const set = new Set(nextStats.unlockedBadges);
    if (nextStats.procrastinationsDefeated >= 1) set.add('quebra-gelo');
    if (nextStats.summariesGenerated >= 1) set.add('simplificador');
    if (nextStats.focusedMinutesToday >= 15) set.add('foco-15');
    if (nextStats.procrastinationsDefeated >= 3) set.add('constancia');
    return Array.from(set);
  };

  const handleToggleComplete = (taskId: string) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;
    const becomingDone = !target.completed;

    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: becomingDone } : t))
    );

    if (becomingDone) {
      audioEngine.playVictorySpark();
      fireMicroConfetti();
      setStats((prev) => {
        const updated: UserStats = {
          ...prev,
          focusedMinutesToday: prev.focusedMinutesToday + 5,
          procrastinationsDefeated: prev.procrastinationsDefeated + 1,
          historyLog: [
            {
              id: `log-${Date.now()}`,
              timestamp: liveTime,
              label: `Concluiu "${target.title}" (${target.subject})`,
              minutes: 5,
              type: 'complete'
            },
            ...prev.historyLog
          ]
        };
        updated.unlockedBadges = unlockBadgesHelper(updated);
        return updated;
      });
      showToast(`Boa! "${target.title}" concluída sem sobrecarga!`);
    }
  };

  const handleToggleAlarm = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, alarmEnabled: !t.alarmEnabled } : t
      )
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    showToast('Tarefa removida da agenda.');
  };

  const handleCreateTask = (newTask: StudyTask) => {
    setTasks((prev) => [newTask, ...prev]);
    setSelectedDestravaTaskId(newTask.id);
    audioEngine.playVictorySpark();
    showToast(`Tarefa criada com introdução leve e alarme às ${newTask.alarmTime}!`);
  };

  const handleLaunchDestrava = (task: StudyTask) => {
    setSelectedDestravaTaskId(task.id);
    setActiveTab('destrava');
  };

  const handleTriggerAlarmPreview = (task: StudyTask) => {
    audioEngine.playGentleAlarmChime();
    setRingingTask(task);
  };

  const handleAlarmStartTwoMin = (task: StudyTask) => {
    setRingingTask(null);
    setSelectedDestravaTaskId(task.id);
    setActiveTab('destrava');
    setStats((prev) => {
      const badges = Array.from(new Set([...prev.unlockedBadges, 'anti-alarme', 'quebra-gelo']));
      return {
        ...prev,
        procrastinationsDefeated: prev.procrastinationsDefeated + 1,
        unlockedBadges: badges,
        historyLog: [
          {
            id: `log-${Date.now()}`,
            timestamp: liveTime,
            label: `Atendeu Alarme de Ignição: ${task.title}`,
            minutes: 2,
            type: 'ignition'
          },
          ...prev.historyLog
        ]
      };
    });
    showToast('Alarme aceito! Começando só 2 minutos para quebrar o gelo ⚡');
  };

  const handleAlarmReadSummaryOnly = (task: StudyTask) => {
    setRingingTask(null);
    audioEngine.playVictorySpark();
    fireMicroConfetti();
    setStats((prev) => {
      const badges = Array.from(new Set([...prev.unlockedBadges, 'anti-alarme']));
      return {
        ...prev,
        procrastinationsDefeated: prev.procrastinationsDefeated + 1,
        focusedMinutesToday: prev.focusedMinutesToday + 2,
        unlockedBadges: badges,
        historyLog: [
          {
            id: `log-${Date.now()}`,
            timestamp: liveTime,
            label: `Leu resumo rápido no alarme: ${task.subject}`,
            minutes: 2,
            type: 'ignition'
          },
          ...prev.historyLog
        ]
      };
    });
    setActiveTab('hoje');
    showToast('Ótimo começo! Ler o resumo de 1 min já quebrou o zero de hoje.');
  };

  const handleAlarmSnooze = (task: StudyTask) => {
    const [hh, mm] = task.alarmTime.split(':').map(Number);
    const d = new Date();
    d.setHours(hh || 14, (mm || 0) + 10);
    const nextTime = d.toTimeString().slice(0, 5);

    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, alarmTime: nextTime } : t))
    );
    setRingingTask(null);
    showToast(`Sem culpa! Lembrete remarcado suavemente para ${nextTime}.`);
  };

  const handleSessionVictory = useCallback(
    (taskId: string, minutesCompleted: number, markTaskDone: boolean) => {
      const target = tasks.find((t) => t.id === taskId);
      fireMicroConfetti();

      if (markTaskDone) {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === taskId
              ? { ...t, completed: true, ignitionCount: t.ignitionCount + 1 }
              : t
          )
        );
      } else {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === taskId ? { ...t, ignitionCount: t.ignitionCount + 1 } : t
          )
        );
      }

      setStats((prev) => {
        const addedMin = Math.max(2, minutesCompleted);
        const updated: UserStats = {
          ...prev,
          procrastinationsDefeated: prev.procrastinationsDefeated + 1,
          focusedMinutesToday: prev.focusedMinutesToday + addedMin,
          historyLog: [
            {
              id: `log-${Date.now()}`,
              timestamp: liveTime,
              label: markTaskDone
                ? `Concluiu "${target?.title || 'Estudo'}" sem procrastinar`
                : `Venceu a inércia (${addedMin} min) em ${target?.subject || 'Estudo'}`,
              minutes: addedMin,
              type: markTaskDone ? 'complete' : 'ignition'
            },
            ...prev.historyLog
          ]
        };
        updated.unlockedBadges = unlockBadgesHelper(updated);
        return updated;
      });

      if (markTaskDone) {
        showToast('Tarefa concluída! Menos peso na sua semana 🎉');
      } else {
        showToast('2 minutos concluídos! A inércia já ficou para trás ⚡');
      }
    },
    [tasks, fireMicroConfetti, liveTime, showToast]
  );

  const handleSaveNote = (note: SimplifiedNote) => {
    setNotes((prev) => [note, ...prev.slice(0, 14)]);
    audioEngine.playVictorySpark();
    setStats((prev) => {
      const updated: UserStats = {
        ...prev,
        summariesGenerated: prev.summariesGenerated + 1,
        mentalMinutesSaved: prev.mentalMinutesSaved + note.savedMinutes,
        historyLog: [
          {
            id: `log-${Date.now()}`,
            timestamp: liveTime,
            label: `Simplificou "${note.title}" (-${note.reductionPercent}% leitura)`,
            minutes: note.savedMinutes,
            type: 'summary'
          },
          ...prev.historyLog
        ]
      };
      updated.unlockedBadges = unlockBadgesHelper(updated);
      return updated;
    });
    showToast(`Resumo gerado offline! ~${note.savedMinutes} min de desgaste poupados.`);
  };

  const handleUpdateProfile = (name: string, course: string) => {
    setStats((prev) => ({ ...prev, userName: name, userCourse: course }));
    showToast('Perfil atualizado!');
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setTasks(INITIAL_TASKS);
    setNotes(INITIAL_NOTES);
    setStats(INITIAL_STATS);
    setEnergy('normal');
    setSelectedDestravaTaskId(INITIAL_TASKS[0].id);
    showToast('Dados iniciais do Leonardo restaurados!');
  };

  const firstPendingTask = tasks.find((t) => !t.completed) || tasks[0];

  return (
    <div
      className={`outer-stage ${darkMode ? 'theme-dark' : 'theme-light'} ${
        phoneFrameMode ? 'framed-stage' : 'fullscreen-stage'
      }`}
    >
      {/* Barra auxiliar discreta no Desktop para facilitar testes de avaliação */}
      <div className="desktop-demo-toolbar">
        <div className="demo-brand">
          <Leaf size={15} />
          <strong>FocoLeve</strong>
          <span className="offline-pill-desktop">
            <WifiOff size={11} /> 100% Offline
          </span>
        </div>
        <div className="demo-toolbar-actions">
          {firstPendingTask && (
            <button
              type="button"
              className="demo-btn accent"
              onClick={() => handleTriggerAlarmPreview(firstPendingTask)}
            >
              <BellRing size={13} />
              <span>Testar Alarme</span>
            </button>
          )}
          <button
            type="button"
            className="demo-btn"
            onClick={() => setPhoneFrameMode((p) => !p)}
          >
            {phoneFrameMode ? <Maximize2 size={13} /> : <Smartphone size={13} />}
            <span>{phoneFrameMode ? 'Expandir' : 'Celular'}</span>
          </button>
        </div>
      </div>

      {/* Container Mobile App */}
      <div className="mobile-device-shell">
        {/* Status Bar Superior Nativa */}
        <header className="mobile-topbar">
          <div className="brand-lockup">
            <div className="brand-logo-dot">
              <Leaf size={15} />
            </div>
            <div>
              <span className="brand-name">FocoLeve</span>
              <span className="offline-micro-tag">
                <WifiOff size={10} /> Offline
              </span>
            </div>
          </div>

          <div className="topbar-right">
            <span className="live-clock">{liveTime}</span>
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Alternar tema claro/escuro"
              title="Alternar modo noturno"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>

        {/* Toast Flutuante */}
        {toastMessage && (
          <div className="mobile-toast" role="status" aria-live="polite">
            {toastMessage}
          </div>
        )}

        {/* Área Principal da Aba Ativa */}
        <main className="mobile-main-viewport">
          {activeTab === 'hoje' && (
            <TodayTab
              userName={stats.userName}
              userCourse={stats.userCourse}
              energy={energy}
              onChangeEnergy={setEnergy}
              tasks={tasks}
              onToggleComplete={handleToggleComplete}
              onToggleAlarm={handleToggleAlarm}
              onDeleteTask={handleDeleteTask}
              onLaunchDestrava={handleLaunchDestrava}
              onTriggerAlarmPreview={handleTriggerAlarmPreview}
              onOpenNewTaskModal={() => setIsNewTaskOpen(true)}
            />
          )}

          {activeTab === 'destrava' && (
            <DestravaTab
              tasks={tasks}
              selectedTaskId={selectedDestravaTaskId}
              onSelectTask={setSelectedDestravaTaskId}
              onSessionVictory={handleSessionVictory}
            />
          )}

          {activeTab === 'simplificar' && (
            <SimplificarTab
              notes={notes}
              onSaveNote={handleSaveNote}
              onScheduleFromNote={handleCreateTask}
            />
          )}

          {activeTab === 'evolucao' && (
            <EvolucaoTab
              stats={stats}
              energy={energy}
              onUpdateProfile={handleUpdateProfile}
              onResetDemo={handleResetDemo}
            />
          )}
        </main>

        {/* Barra de Navegação Inferior Mobile */}
        <nav className="mobile-bottom-nav" aria-label="Navegação principal">
          <button
            type="button"
            className={`nav-tab-btn ${activeTab === 'hoje' ? 'active' : ''}`}
            onClick={() => setActiveTab('hoje')}
          >
            <CalendarCheck2 size={20} />
            <span>Hoje</span>
          </button>

          <button
            type="button"
            className={`nav-tab-btn ${activeTab === 'destrava' ? 'active' : ''}`}
            onClick={() => setActiveTab('destrava')}
          >
            <Zap size={20} />
            <span>Destrava</span>
          </button>

          <button
            type="button"
            className={`nav-tab-btn ${activeTab === 'simplificar' ? 'active' : ''}`}
            onClick={() => setActiveTab('simplificar')}
          >
            <Sparkles size={20} />
            <span>Simplificar</span>
          </button>

          <button
            type="button"
            className={`nav-tab-btn ${activeTab === 'evolucao' ? 'active' : ''}`}
            onClick={() => setActiveTab('evolucao')}
          >
            <Trophy size={20} />
            <span>Incentivo</span>
          </button>
        </nav>

        {/* Modais nativos dentro do viewport mobile */}
        <AlarmOverlayModal
          task={ringingTask}
          onStartTwoMin={handleAlarmStartTwoMin}
          onReadSummaryOnly={handleAlarmReadSummaryOnly}
          onSnooze={handleAlarmSnooze}
          onClose={() => setRingingTask(null)}
        />

        <NewTaskModal
          isOpen={isNewTaskOpen}
          onClose={() => setIsNewTaskOpen(false)}
          onCreateTask={handleCreateTask}
        />
      </div>
    </div>
  );
};

export default App;
