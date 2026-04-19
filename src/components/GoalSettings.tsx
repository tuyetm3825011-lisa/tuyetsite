import { useState } from "react";

interface GoalSettingsProps {
  dailyGoal: number;
  onGoalChange: (goal: number) => void;
}

export default function GoalSettings({ dailyGoal, onGoalChange }: GoalSettingsProps) {
  const [weight, setWeight] = useState(60);
  const [height, setHeight] = useState(165);
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState<"male" | "female">("female");
  const [activity, setActivity] = useState(1.375);
  const [goal, setGoal] = useState<"lose" | "maintain" | "gain">("lose");
  const [showCalc, setShowCalc] = useState(false);

  const bmi = weight / Math.pow(height / 100, 2);
  const bmiStatus =
    bmi < 18.5 ? { label: "Thiếu cân", color: "#3498DB", emoji: "😟" }
    : bmi < 25 ? { label: "Bình thường", color: "#2ECC71", emoji: "😊" }
    : bmi < 30 ? { label: "Thừa cân", color: "#F39C12", emoji: "😅" }
    : { label: "Béo phì", color: "#E74C3C", emoji: "😨" };

  const calculateTDEE = () => {
    const bmr =
      gender === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;
    const tdee = bmr * activity;
    const goalMultiplier = goal === "lose" ? 0.8 : goal === "gain" ? 1.15 : 1;
    return Math.round(tdee * goalMultiplier);
  };

  const handleApply = () => {
    const suggested = calculateTDEE();
    onGoalChange(suggested);
    setShowCalc(false);
  };

  const activityOptions = [
    { value: 1.2, label: "🛋️ Ít vận động", desc: "Ngồi nhiều, hầu như không tập" },
    { value: 1.375, label: "🚶 Nhẹ nhàng", desc: "Tập 1-3 buổi/tuần" },
    { value: 1.55, label: "🏃 Vừa phải", desc: "Tập 3-5 buổi/tuần" },
    { value: 1.725, label: "💪 Tích cực", desc: "Tập 6-7 buổi/tuần" },
    { value: 1.9, label: "🔥 Rất tích cực", desc: "Vận động cường độ cao hàng ngày" },
  ];

  return (
    <div className="goal-settings">
      <div className="goal-main">
        <div className="goal-display">
          <span style={{ fontSize: 32 }}>🎯</span>
          <div>
            <div className="goal-label">Mục tiêu hàng ngày</div>
            <div className="goal-value">{dailyGoal} <span className="goal-unit">kcal</span></div>
          </div>
        </div>

        <div className="bmi-display" style={{ borderColor: bmiStatus.color }}>
          <span style={{ fontSize: 24 }}>{bmiStatus.emoji}</span>
          <div>
            <div className="bmi-label">BMI của bạn</div>
            <div className="bmi-value" style={{ color: bmiStatus.color }}>
              {bmi.toFixed(1)} - {bmiStatus.label}
            </div>
          </div>
        </div>

        <div className="quick-goals">
          {[1200, 1500, 1800, 2000, 2200, 2500].map((cal) => (
            <button
              key={cal}
              className={`quick-btn ${dailyGoal === cal ? "quick-active" : ""}`}
              onClick={() => onGoalChange(cal)}
            >
              {cal}
            </button>
          ))}
        </div>

        <button className="calc-toggle-btn" onClick={() => setShowCalc(!showCalc)}>
          {showCalc ? "✕ Đóng" : "⚡ Tính TDEE cá nhân hóa"}
        </button>
      </div>

      {showCalc && (
        <div className="calc-panel">
          <h4 className="calc-title">🔬 Tính TDEE (Tổng năng lượng tiêu thụ)</h4>

          <div className="calc-grid">
            <div className="calc-field">
              <label>⚖️ Cân nặng (kg)</label>
              <div className="num-input-row">
                <button onClick={() => setWeight(Math.max(30, weight - 1))}>−</button>
                <input type="number" value={weight} onChange={(e) => setWeight(+e.target.value)} />
                <button onClick={() => setWeight(weight + 1)}>+</button>
              </div>
            </div>

            <div className="calc-field">
              <label>📏 Chiều cao (cm)</label>
              <div className="num-input-row">
                <button onClick={() => setHeight(Math.max(100, height - 1))}>−</button>
                <input type="number" value={height} onChange={(e) => setHeight(+e.target.value)} />
                <button onClick={() => setHeight(height + 1)}>+</button>
              </div>
            </div>

            <div className="calc-field">
              <label>🎂 Tuổi</label>
              <div className="num-input-row">
                <button onClick={() => setAge(Math.max(15, age - 1))}>−</button>
                <input type="number" value={age} onChange={(e) => setAge(+e.target.value)} />
                <button onClick={() => setAge(age + 1)}>+</button>
              </div>
            </div>

            <div className="calc-field">
              <label>👤 Giới tính</label>
              <div className="gender-row">
                <button className={`gender-btn ${gender === "female" ? "gender-active-f" : ""}`} onClick={() => setGender("female")}>
                  👩 Nữ
                </button>
                <button className={`gender-btn ${gender === "male" ? "gender-active-m" : ""}`} onClick={() => setGender("male")}>
                  👨 Nam
                </button>
              </div>
            </div>
          </div>

          <div className="calc-field">
            <label>🏃 Mức độ vận động</label>
            <div className="activity-list">
              {activityOptions.map((opt) => (
                <button
                  key={opt.value}
                  className={`activity-btn ${activity === opt.value ? "activity-active" : ""}`}
                  onClick={() => setActivity(opt.value)}
                >
                  <span className="activity-label">{opt.label}</span>
                  <span className="activity-desc">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="calc-field">
            <label>🎯 Mục tiêu của bạn</label>
            <div className="goal-btns">
              <button
                className={`goal-type-btn ${goal === "lose" ? "active-lose" : ""}`}
                onClick={() => setGoal("lose")}
              >
                📉 Giảm cân
              </button>
              <button
                className={`goal-type-btn ${goal === "maintain" ? "active-maintain" : ""}`}
                onClick={() => setGoal("maintain")}
              >
                ⚖️ Duy trì
              </button>
              <button
                className={`goal-type-btn ${goal === "gain" ? "active-gain" : ""}`}
                onClick={() => setGoal("gain")}
              >
                📈 Tăng cân
              </button>
            </div>
          </div>

          <div className="calc-result">
            <div className="calc-result-label">TDEE dự kiến của bạn</div>
            <div className="calc-result-value">{calculateTDEE()} kcal/ngày</div>
            <button className="apply-btn" onClick={handleApply}>
              ✅ Áp dụng mục tiêu này
            </button>
          </div>
        </div>
      )}

      <style>{`
        .goal-settings {
          background: white;
          border-radius: 24px;
          padding: 20px;
          border: 3px solid #E8F8F5;
          box-shadow: 0 4px 0 #A9DFBF, 0 8px 24px rgba(46,204,113,0.08);
        }
        .goal-main { display: flex; flex-direction: column; gap: 14px; }
        .goal-display {
          display: flex;
          align-items: center;
          gap: 14px;
          background: linear-gradient(135deg, #F0FFF4, #E8F8F5);
          border-radius: 16px;
          padding: 14px 16px;
          border: 2px solid #A9DFBF;
        }
        .goal-label { font-size: 12px; font-weight: 700; color: #1E8449; }
        .goal-value { font-family: 'Fredoka One', sans-serif; font-size: 26px; color: #1A7A40; line-height: 1; }
        .goal-unit { font-size: 14px; color: #27AE60; }
        .bmi-display {
          display: flex;
          align-items: center;
          gap: 14px;
          border-radius: 16px;
          padding: 12px 16px;
          border: 2.5px solid;
          background: white;
        }
        .bmi-label { font-size: 11px; font-weight: 700; color: #666; }
        .bmi-value { font-family: 'Fredoka One', sans-serif; font-size: 16px; }
        .quick-goals {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 6px;
        }
        .quick-btn {
          padding: 8px 4px;
          border-radius: 10px;
          border: 2px solid #eee;
          background: white;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          color: #555;
          transition: all 0.2s;
        }
        .quick-btn:hover { border-color: #27AE60; color: #27AE60; }
        .quick-active {
          background: #27AE60 !important;
          border-color: #27AE60 !important;
          color: white !important;
          box-shadow: 0 3px 0 #1E8449;
        }
        .calc-toggle-btn {
          padding: 10px;
          border-radius: 12px;
          border: 2px dashed #27AE60;
          background: #F0FFF4;
          color: #1E8449;
          font-weight: 800;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .calc-toggle-btn:hover { background: #27AE60; color: white; }
        .calc-panel {
          margin-top: 16px;
          padding-top: 16px;
          border-top: 2px dashed #A9DFBF;
          display: flex;
          flex-direction: column;
          gap: 14px;
          animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .calc-title { font-family: 'Fredoka One', sans-serif; font-size: 16px; color: #1E8449; margin: 0; }
        .calc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .calc-field { display: flex; flex-direction: column; gap: 6px; }
        .calc-field label { font-size: 12px; font-weight: 800; color: #555; }
        .num-input-row {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #F8FFFE;
          border-radius: 10px;
          padding: 4px;
          border: 2px solid #A9DFBF;
        }
        .num-input-row button {
          width: 28px; height: 28px;
          border-radius: 8px;
          border: none;
          background: #27AE60;
          color: white;
          font-size: 16px;
          font-weight: 900;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .num-input-row input {
          flex: 1;
          border: none;
          background: transparent;
          text-align: center;
          font-family: 'Fredoka One', sans-serif;
          font-size: 18px;
          color: #333;
          outline: none;
          width: 60px;
        }
        .gender-row { display: flex; gap: 8px; }
        .gender-btn {
          flex: 1;
          padding: 8px;
          border-radius: 10px;
          border: 2px solid #ddd;
          background: white;
          cursor: pointer;
          font-size: 13px;
          font-weight: 700;
          transition: all 0.2s;
        }
        .gender-active-f { background: #FFE4F6 !important; border-color: #FF69B4 !important; color: #C0185E !important; }
        .gender-active-m { background: #E4F0FF !important; border-color: #4169E1 !important; color: #1A3A8A !important; }
        .activity-list { display: flex; flex-direction: column; gap: 6px; }
        .activity-btn {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 8px 12px;
          border-radius: 10px;
          border: 2px solid #ddd;
          background: white;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
        }
        .activity-btn:hover { border-color: #27AE60; }
        .activity-active { border-color: #27AE60 !important; background: #F0FFF4 !important; }
        .activity-label { font-size: 13px; font-weight: 800; color: #333; }
        .activity-desc { font-size: 11px; color: #999; }
        .goal-btns { display: flex; gap: 8px; }
        .goal-type-btn {
          flex: 1;
          padding: 8px 4px;
          border-radius: 10px;
          border: 2px solid #ddd;
          background: white;
          cursor: pointer;
          font-size: 12px;
          font-weight: 700;
          transition: all 0.2s;
        }
        .active-lose { background: #FFF0F0 !important; border-color: #E74C3C !important; color: #C0392B !important; }
        .active-maintain { background: #F0F8FF !important; border-color: #3498DB !important; color: #1A5276 !important; }
        .active-gain { background: #F0FFF4 !important; border-color: #27AE60 !important; color: #1E8449 !important; }
        .calc-result {
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 16px;
          padding: 16px;
          text-align: center;
        }
        .calc-result-label { font-size: 12px; color: rgba(255,255,255,0.8); font-weight: 700; }
        .calc-result-value { font-family: 'Fredoka One', sans-serif; font-size: 28px; color: white; margin: 4px 0 12px; }
        .apply-btn {
          padding: 10px 24px;
          border-radius: 50px;
          border: none;
          background: white;
          color: #5B2C6F;
          font-family: 'Fredoka One', sans-serif;
          font-size: 15px;
          cursor: pointer;
          box-shadow: 0 3px 0 rgba(0,0,0,0.1);
          transition: all 0.2s;
        }
        .apply-btn:hover { transform: translateY(-2px); box-shadow: 0 5px 0 rgba(0,0,0,0.1); }
      `}</style>
    </div>
  );
}
