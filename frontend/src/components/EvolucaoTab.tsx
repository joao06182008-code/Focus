import React, { useState } from 'react';
import {
  Flame,
  Zap,
  Feather,
  Clock,
  MessageSquareHeart,
  Edit3,
  Check,
  RotateCcw,
  Award
} from 'lucide-react';
import { EnergyLevel, UserStats } from '../types';
import { BADGE_CATALOG, COACH_MESSAGES } from '../data/initialData';
import { audioEngine } from '../engine/audioEngine';

interface EvolucaoTabProps {
  stats: UserStats;
  energy: EnergyLevel;
  onUpdateProfile: (name: string, course: string) => void;
  onResetDemo: () => void;
}

export const EvolucaoTab: React.FC<EvolucaoTabProps> = ({
  stats,
  energy,
  onUpdateProfile,
  onResetDemo
}) => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(stats.userName);
  const [draftCourse, setDraftCourse] = useState(stats.userCourse);

  const messages = COACH_MESSAGES[energy];
  const currentMessage = messages[quoteIdx % messages.length];

  const handleNextIncentive = () => {
    audioEngine.playVictorySpark();
    setQuoteIdx((prev) => prev + 1);
  };

  const handleSaveProfile = () => {
    if (draftName.trim()) {
      onUpdateProfile(draftName.trim(), draftCourse.trim() || 'Graduação');
    }
    setEditingProfile(false);
  };

  return (
    <div className="tab-scroll-content">
      {/* Perfil do Estudante */}
      <section className="profile-card">
        {!editingProfile ? (
          <div className="profile-row">
            <div className="avatar-circle">
              {stats.userName.charAt(0).toUpperCase()}
            </div>
            <div className="profile-text">
              <h2>{stats.userName}</h2>
              <p>{stats.userCourse}</p>
            </div>
            <button
              type="button"
              className="icon-btn-subtle"
              onClick={() => {
                setDraftName(stats.userName);
                setDraftCourse(stats.userCourse);
                setEditingProfile(true);
              }}
              aria-label="Editar perfil"
              title="Editar perfil"
            >
              <Edit3 size={16} />
            </button>
          </div>
        ) : (
          <div className="profile-edit-form">
            <input
              type="text"
              className="text-input"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Seu nome"
            />
            <input
              type="text"
              className="text-input"
              value={draftCourse}
              onChange={(e) => setDraftCourse(e.target.value)}
              placeholder="Curso e período"
            />
            <button type="button" className="btn-primary-ignition" onClick={handleSaveProfile}>
              <Check size={16} />
              <span>Salvar Perfil</span>
            </button>
          </div>
        )}
      </section>

      {/* Card de Incentivo Ativo */}
      <section className="coach-incentive-card">
        <div className="coach-header">
          <MessageSquareHeart size={18} />
          <span>Incentivo Para Agora</span>
        </div>
        <p className="coach-quote">“{currentMessage}”</p>
        <button type="button" className="btn-coach-refresh" onClick={handleNextIncentive}>
          <span>Me dê outro incentivo positivo ✨</span>
        </button>
      </section>

      {/* 4 Indicadores de Alívio de Sobrecarga */}
      <section className="stats-grid-4">
        <div className="stat-tile">
          <div className="stat-icon-wrap amber">
            <Flame size={18} />
          </div>
          <strong>{stats.streakDays} dias</strong>
          <span>Ofensiva sem culpa</span>
        </div>

        <div className="stat-tile">
          <div className="stat-icon-wrap green">
            <Zap size={18} />
          </div>
          <strong>{stats.procrastinationsDefeated}×</strong>
          <span>Inércias vencidas</span>
        </div>

        <div className="stat-tile">
          <div className="stat-icon-wrap teal">
            <Feather size={18} />
          </div>
          <strong>~{stats.mentalMinutesSaved} min</strong>
          <span>Desgaste poupado</span>
        </div>

        <div className="stat-tile">
          <div className="stat-icon-wrap blue">
            <Clock size={18} />
          </div>
          <strong>{stats.focusedMinutesToday} min</strong>
          <span>Foco leve hoje</span>
        </div>
      </section>

      {/* Galeria de Conquistas */}
      <section className="badges-section">
        <h3 className="subsection-heading">
          <Award size={17} />
          <span>Conquistas Anti-Procrastinação</span>
        </h3>
        <div className="badges-list">
          {BADGE_CATALOG.map((badge) => {
            const unlocked = stats.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`badge-item ${unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="badge-emoji">{badge.icon}</div>
                <div className="badge-copy">
                  <strong>
                    {badge.title} {unlocked && <span className="unlocked-pill">Conquistada</span>}
                  </strong>
                  <p>{badge.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Histórico de Pequenas Vitórias */}
      <section className="history-section">
        <h3 className="subsection-heading">Pequenas Vitórias Recentes</h3>
        <div className="history-list">
          {stats.historyLog.slice(0, 6).map((item) => (
            <div key={item.id} className="history-row">
              <span className={`history-dot ${item.type}`} />
              <div className="history-info">
                <p>{item.label}</p>
                <span>{item.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <button type="button" className="btn-reset-demo" onClick={onResetDemo}>
        <RotateCcw size={14} />
        <span>Restaurar dados iniciais de demonstração</span>
      </button>
    </div>
  );
};
