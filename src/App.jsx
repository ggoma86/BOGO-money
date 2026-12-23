
import React, { useEffect, useState } from 'react';
import { supabase } from './supabase.js';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setError(error.message);
      setSession(data?.session ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async () => {
    setLoginLoading(true);
    setError('');

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      setError(error.message);
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) setError(error.message);
  };

  const expenses = [
    { icon: '☕', name: '카페 데이트', person: '🐶 보상', amount: 15000 },
    { icon: '🛒', name: '장보기', person: '🐾 공동', amount: 48000 },
    { icon: '🛍️', name: '쇼핑', person: '🐱 호야', amount: 30000 },
    { icon: '🚗', name: '주유비', person: '🐶 보상', amount: 60000 },
  ];

  if (loading) {
    return <div className="app">🐾 BOGO MONEY 불러오는 중...</div>;
  }

  if (!session) {
    return (
      <div className="app">
        <header className="top">
          <div>
            <span className="logo">🐾 BOGO MONEY</span>
            <p>우리의 작은 부자 생활 💚</p>
          </div>
          <div className="profile">🐶 🐱</div>
        </header>

        <section className="welcome">
          <div>
            <span>WELCOME TO OUR HOME 🏡</span>
            <h1>우리 부부의<br />행복한 돈 관리! 💚</h1>
            <p>보상과 호야의 특별한 가계부</p>
          </div>
          <div className="characters">🐶💕🐱</div>
        </section>

        <section className="balance" style={{ textAlign: 'center' }}>
          <h2>BOGO MONEY 🐾</h2>
          <p>우리 부부만의 가계부에 로그인해 주세요.</p>

          <button
            onClick={handleLogin}
            disabled={loginLoading}
            style={{
              background: '#fff',
              color: '#333',
              border: '1px solid #ddd',
              borderRadius: '14px',
              padding: '15px 24px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginTop: '20px',
              width: '100%',
            }}
          >
            {loginLoading ? '로그인 연결 중...' : '🔑 Google로 로그인'}
          </button>

          {error && (
            <p style={{ color: 'crimson', marginTop: '15px' }}>
              {error}
            </p>
          )}
        </section>

        <footer>🐶 보상과 🐱 호야의 행복한 가계부 ♡</footer>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="top">
        <div>
          <span className="logo">🐾 BOGO MONEY</span>
          <p>우리의 작은 부자 생활 💚</p>
        </div>
        <div className="profile">🐶 🐱</div>
      </header>

      <section className="welcome">
        <div>
          <span>WELCOME TO OUR HOME 🏡</span>
          <h1>오늘도 알뜰하게,<br />행복하게! 💚</h1>
          <p>우리 부부의 소중한 돈 관리</p>
        </div>
        <div className="characters">🐶💕🐱</div>
      </section>

      <section className="balance">
        <p>💰 이번 달 남은 예산</p>
        <h2>3,250,000원</h2>
        <div className="summary">
          <div>
            <span>🌷 이번 달 수입</span>
            <strong>5,000,000원</strong>
          </div>
          <div>
            <span>🛍️ 이번 달 지출</span>
            <strong>1,750,000원</strong>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <h3>📊 이번 달 소비 현황</h3>
          <span>12월</span>
        </div>
        <div className="stats">
          <div className="stat-card">
            <span>🐶 보상</span>
            <strong>650,000원</strong>
          </div>
          <div className="stat-card">
            <span>🐱 호야</span>
            <strong>450,000원</strong>
          </div>
          <div className="stat-card">
            <span>🐾 공동</span>
            <strong>650,000원</strong>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <h3>🐾 최근 거래내역</h3>
          <span>전체 보기 ›</span>
        </div>
        <div className="transactions">
          {expenses.map((item, index) => (
            <div className="transaction" key={index}>
              <div className="expense-icon">{item.icon}</div>
              <div className="expense-info">
                <strong>{item.name}</strong>
                <span>{item.person}</span>
              </div>
              <strong className="amount">
                -{item.amount.toLocaleString()}원
              </strong>
            </div>
          ))}
        </div>
      </section>

      <section className="goal">
        <h3>🎯 우리의 저축 목표</h3>
        <p>차곡차곡 모아서 행복한 미래 만들기!</p>
        <div className="progress">
          <div />
        </div>
        <span>목표 달성률 65% 💚</span>
      </section>

      <section className="section">
        <p>로그인 계정: {session.user?.email}</p>
        <button onClick={handleLogout}>로그아웃</button>
        {error && <p style={{ color: 'crimson' }}>{error}</p>}
      </section>

      <footer>🐶 우리 집 강아지와 🐱 우리 집 고양이의 행복한 가계부 ♡</footer>
    </div>
  );
}
