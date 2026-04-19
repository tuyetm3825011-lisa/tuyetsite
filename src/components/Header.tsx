

interface HeaderProps {
  totalCalories: number;
  dailyGoal: number;
}

export default function Header({ totalCalories, dailyGoal }: HeaderProps) {
  const percent = Math.min((totalCalories / dailyGoal) * 100, 100);
  const remaining = dailyGoal - totalCalories;
  const isOver = totalCalories > dailyGoal;

  return (
    <header className="cartoon-header">
      <div className="header-inner">
        {/* Logo */}
        <div className="logo-area">
          <div className="logo-icon">
            <span style={{ fontSize: 36 }}>🥗</span>
          </div>
          <div>
            <h1 className="logo-title">CalorieCute</h1>
            <p className="logo-subtitle">Ăn ngon · Sống khỏe · Giữ dáng đẹp</p>
          </div>
        </div>

        {/* Daily Summary */}
        <div className="daily-summary">
          <div className="summary-pills">
            <div className="summary-pill pill-orange">
              <span className="pill-emoji">🔥</span>
              <div>
                <div className="pill-value">{totalCalories.toFixed(0)}</div>
                <div className="pill-label">Đã ăn (kcal)</div>
              </div>
            </div>
            <div className="summary-pill pill-blue">
              <span className="pill-emoji">🎯</span>
              <div>
                <div className="pill-value">{dailyGoal}</div>
                <div className="pill-label">Mục tiêu (kcal)</div>
              </div>
            </div>
            <div className={`summary-pill ${isOver ? "pill-red" : "pill-green"}`}>
              <span className="pill-emoji">{isOver ? "⚠️" : "✨"}</span>
              <div>
                <div className="pill-value">{Math.abs(remaining).toFixed(0)}</div>
                <div className="pill-label">{isOver ? "Vượt quá (kcal)" : "Còn lại (kcal)"}</div>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="progress-area">
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill"
                style={{
                  width: `${percent}%`,
                  background: isOver
                    ? "linear-gradient(90deg, #FF6B6B, #EE5A24)"
                    : percent > 80
                    ? "linear-gradient(90deg, #F9CA24, #F0932B)"
                    : "linear-gradient(90deg, #6BDD9E, #2ECC71)",
                }}
              />
              <div className="progress-emoji" style={{ left: `${Math.min(percent, 95)}%` }}>
                {isOver ? "😅" : percent > 80 ? "😊" : "😋"}
              </div>
            </div>
            <div className="progress-label">
              <span>{percent.toFixed(0)}% mục tiêu hàng ngày</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cartoon-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 16px 24px;
          box-shadow: 0 4px 0 #4a3a8a, 0 8px 16px rgba(102,126,234,0.4);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .header-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }
        .logo-area {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .logo-icon {
          width: 60px;
          height: 60px;
          background: white;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 3px 0 #ddd, 0 6px 12px rgba(0,0,0,0.1);
          border: 3px solid rgba(255,255,255,0.5);
        }
        .logo-title {
          font-family: 'Fredoka One', sans-serif;
          font-size: 28px;
          color: white;
          line-height: 1;
          text-shadow: 2px 2px 0 rgba(0,0,0,0.2);
        }
        .logo-subtitle {
          font-size: 12px;
          color: rgba(255,255,255,0.85);
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        .daily-summary {
          flex: 1;
          max-width: 600px;
        }
        .summary-pills {
          display: flex;
          gap: 10px;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }
        .summary-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: 50px;
          border: 2.5px solid rgba(255,255,255,0.3);
          flex: 1;
          min-width: 100px;
        }
        .pill-orange { background: rgba(255,159,67,0.3); }
        .pill-blue { background: rgba(84,160,255,0.3); }
        .pill-green { background: rgba(107,221,158,0.3); }
        .pill-red { background: rgba(255,107,107,0.3); }
        .pill-emoji { font-size: 20px; }
        .pill-value {
          font-family: 'Fredoka One', sans-serif;
          font-size: 18px;
          color: white;
          line-height: 1;
        }
        .pill-label {
          font-size: 10px;
          color: rgba(255,255,255,0.8);
          font-weight: 600;
        }
        .progress-area { }
        .progress-bar-bg {
          height: 18px;
          background: rgba(255,255,255,0.2);
          border-radius: 50px;
          overflow: visible;
          position: relative;
          border: 2px solid rgba(255,255,255,0.3);
        }
        .progress-bar-fill {
          height: 100%;
          border-radius: 50px;
          transition: width 0.6s cubic-bezier(0.34,1.56,0.64,1);
        }
        .progress-emoji {
          position: absolute;
          top: -6px;
          font-size: 20px;
          transform: translateX(-50%);
          transition: left 0.6s cubic-bezier(0.34,1.56,0.64,1);
          filter: drop-shadow(0 2px 3px rgba(0,0,0,0.3));
        }
        .progress-label {
          text-align: right;
          margin-top: 4px;
          font-size: 11px;
          color: rgba(255,255,255,0.8);
          font-weight: 700;
        }
      `}</style>
    </header>
  );
}
