import { MealEntry } from "./MealTracker";
import { mealTypes } from "../data/foodDatabase";

interface NutritionChartProps {
  meals: Record<string, MealEntry[]>;
  dailyGoal: number;
}

export default function NutritionChart({ meals, dailyGoal }: NutritionChartProps) {
  const totalCalories = Object.values(meals).flat().reduce((sum, e) => sum + e.calories, 0);
  const totalProtein = Object.values(meals).flat().reduce((sum, e) => sum + e.protein, 0);
  const totalCarbs = Object.values(meals).flat().reduce((sum, e) => sum + e.carbs, 0);
  const totalFat = Object.values(meals).flat().reduce((sum, e) => sum + e.fat, 0);
  const totalFiber = Object.values(meals).flat().reduce((sum, e) => sum + e.fat, 0);

  const totalMacrosCal = totalProtein * 4 + totalCarbs * 4 + totalFat * 9;
  const proteinPct = totalMacrosCal > 0 ? (totalProtein * 4 / totalMacrosCal) * 100 : 30;
  const carbsPct = totalMacrosCal > 0 ? (totalCarbs * 4 / totalMacrosCal) * 100 : 45;
  const fatPct = totalMacrosCal > 0 ? (totalFat * 9 / totalMacrosCal) * 100 : 25;

  const caloriesByMeal = mealTypes.map((m) => ({
    ...m,
    actual: (meals[m.id] || []).reduce((sum, e) => sum + e.calories, 0),
  }));

  const maxMealCal = Math.max(...caloriesByMeal.map((m) => Math.max(m.actual, m.targetCalories)));

  // Donut chart
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const gapAngle = 0.05;

  let currentOffset = 0;
  const segments = [
    { pct: proteinPct / 100, color: "#2ECC71", label: "Đạm" },
    { pct: carbsPct / 100, color: "#F39C12", label: "Tinh bột" },
    { pct: fatPct / 100, color: "#E74C3C", label: "Chất béo" },
  ];

  const donutSegments = segments.map((seg) => {
    const len = seg.pct * circumference * (1 - gapAngle * 3);
    const gap = gapAngle * circumference;
    const dashArray = `${len} ${circumference - len}`;
    const dashOffset = -currentOffset;
    currentOffset += len + gap;
    return { ...seg, dashArray, dashOffset: circumference / 4 + dashOffset };
  });

  return (
    <div className="nutrition-chart-panel">
      <h2 className="section-title">
        <span>📊</span> Phân tích dinh dưỡng
      </h2>

      {/* Macro donut */}
      <div className="donut-section">
        <svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r={radius} fill="none" stroke="#F5F5F5" strokeWidth="22" />
          {donutSegments.map((seg, i) => (
            <circle
              key={i}
              cx="90" cy="90"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="22"
              strokeDasharray={seg.dashArray}
              strokeDashoffset={seg.dashOffset}
              strokeLinecap="round"
            />
          ))}
          <text x="90" y="83" textAnchor="middle" fontSize="22" fontWeight="900" fill="#333" fontFamily="'Fredoka One', sans-serif">
            {totalCalories.toFixed(0)}
          </text>
          <text x="90" y="102" textAnchor="middle" fontSize="11" fill="#999" fontWeight="700">
            kcal hôm nay
          </text>
        </svg>

        <div className="macro-legend">
          <div className="legend-item">
            <div className="legend-dot" style={{ background: "#2ECC71" }} />
            <span className="legend-label">Đạm</span>
            <span className="legend-val">{totalProtein.toFixed(1)}g</span>
            <span className="legend-pct">{proteinPct.toFixed(0)}%</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot" style={{ background: "#F39C12" }} />
            <span className="legend-label">Tinh bột</span>
            <span className="legend-val">{totalCarbs.toFixed(1)}g</span>
            <span className="legend-pct">{carbsPct.toFixed(0)}%</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot" style={{ background: "#E74C3C" }} />
            <span className="legend-label">Chất béo</span>
            <span className="legend-val">{totalFat.toFixed(1)}g</span>
            <span className="legend-pct">{fatPct.toFixed(0)}%</span>
          </div>
          <div className="legend-item" style={{ borderTop: "2px dashed #eee", paddingTop: 8, marginTop: 4 }}>
            <span style={{ fontSize: 14 }}>🌾</span>
            <span className="legend-label">Chất xơ</span>
            <span className="legend-val">{totalFiber.toFixed(1)}g</span>
            <span className="legend-pct muted">/ 25g</span>
          </div>
        </div>
      </div>

      {/* Meal breakdown bars */}
      <div className="meal-bars-section">
        <div className="meal-bars-title">Phân bổ calo theo bữa</div>
        {caloriesByMeal.map((meal) => {
          const actualPct = maxMealCal > 0 ? (meal.actual / maxMealCal) * 100 : 0;
          const targetPct = maxMealCal > 0 ? (meal.targetCalories / maxMealCal) * 100 : 0;
          const isOver = meal.actual > meal.targetCalories;

          return (
            <div key={meal.id} className="meal-bar-item">
              <div className="meal-bar-label">
                <span>{meal.emoji}</span>
                <span>{meal.label}</span>
              </div>
              <div className="meal-bar-track">
                <div className="meal-bar-target" style={{ width: `${targetPct}%` }} />
                <div
                  className="meal-bar-actual"
                  style={{
                    width: `${actualPct}%`,
                    background: isOver ? "#E74C3C" : meal.color,
                  }}
                />
              </div>
              <div className="meal-bar-values">
                <span style={{ color: isOver ? "#E74C3C" : "#333" }}>
                  {meal.actual.toFixed(0)}
                </span>
                <span className="bar-target-val">/{meal.targetCalories}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Daily Goal Progress */}
      <div className="goal-section">
        <div className="goal-title">🎯 Tiến độ mục tiêu ngày</div>
        <div className="goal-bar-wrap">
          <div
            className="goal-bar-fill"
            style={{
              width: `${Math.min((totalCalories / dailyGoal) * 100, 100)}%`,
              background:
                totalCalories > dailyGoal
                  ? "linear-gradient(90deg,#FF6B6B,#EE5A24)"
                  : "linear-gradient(90deg,#55EFC4,#00B894)",
            }}
          />
        </div>
        <div className="goal-note">
          {totalCalories > dailyGoal
            ? `⚠️ Vượt ${(totalCalories - dailyGoal).toFixed(0)} kcal so với mục tiêu`
            : `✨ Còn ${(dailyGoal - totalCalories).toFixed(0)} kcal để đạt mục tiêu`}
        </div>
      </div>

      {/* Ideal macro guide */}
      <div className="ideal-section">
        <div className="ideal-title">📌 Tỷ lệ lý tưởng để giữ dáng</div>
        <div className="ideal-bars">
          <div className="ideal-row">
            <span className="ideal-label">Đạm 💪</span>
            <div className="ideal-bar-bg">
              <div className="ideal-bar-fill" style={{ width: "30%", background: "#2ECC71" }} />
              <span className="ideal-pct-label">30%</span>
            </div>
          </div>
          <div className="ideal-row">
            <span className="ideal-label">Tinh bột ⚡</span>
            <div className="ideal-bar-bg">
              <div className="ideal-bar-fill" style={{ width: "45%", background: "#F39C12" }} />
              <span className="ideal-pct-label">45%</span>
            </div>
          </div>
          <div className="ideal-row">
            <span className="ideal-label">Chất béo 🧈</span>
            <div className="ideal-bar-bg">
              <div className="ideal-bar-fill" style={{ width: "25%", background: "#E74C3C" }} />
              <span className="ideal-pct-label">25%</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .nutrition-chart-panel {
          background: white;
          border-radius: 24px;
          padding: 20px;
          border: 3px solid #E8F4FD;
          box-shadow: 0 4px 0 #C8E6FA, 0 8px 24px rgba(84,160,255,0.08);
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .section-title {
          font-family: 'Fredoka One', sans-serif;
          font-size: 20px;
          color: #1A5276;
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0;
        }
        .donut-section {
          display: flex;
          align-items: center;
          gap: 16px;
          background: #F8FBFF;
          border-radius: 16px;
          padding: 16px;
          border: 2px solid #E8F4FD;
        }
        .macro-legend { flex: 1; display: flex; flex-direction: column; gap: 8px; }
        .legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
        }
        .legend-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .legend-label { flex: 1; font-weight: 700; color: #333; }
        .legend-val { font-family: 'Fredoka One', sans-serif; font-size: 14px; color: #333; }
        .legend-pct { font-size: 11px; color: #999; font-weight: 700; min-width: 30px; text-align: right; }
        .muted { color: #bbb !important; }
        .meal-bars-section {}
        .meal-bars-title { font-family: 'Fredoka One', sans-serif; font-size: 14px; color: #444; margin-bottom: 10px; }
        .meal-bar-item {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
        }
        .meal-bar-label {
          width: 68px;
          font-size: 11px;
          font-weight: 700;
          color: #555;
          display: flex;
          align-items: center;
          gap: 4px;
          flex-shrink: 0;
        }
        .meal-bar-track {
          flex: 1;
          height: 12px;
          background: #F0F0F0;
          border-radius: 50px;
          position: relative;
          overflow: hidden;
        }
        .meal-bar-target {
          position: absolute;
          top: 0; left: 0; bottom: 0;
          background: rgba(0,0,0,0.06);
          border-right: 2px dashed rgba(0,0,0,0.15);
          border-radius: 50px;
        }
        .meal-bar-actual {
          position: absolute;
          top: 0; left: 0; bottom: 0;
          border-radius: 50px;
          transition: width 0.5s cubic-bezier(0.34,1.56,0.64,1);
        }
        .meal-bar-values { font-size: 11px; font-weight: 800; min-width: 52px; text-align: right; }
        .bar-target-val { color: #bbb; font-size: 10px; }
        .goal-section {}
        .goal-title { font-family: 'Fredoka One', sans-serif; font-size: 14px; color: #444; margin-bottom: 8px; }
        .goal-bar-wrap {
          height: 16px;
          background: #F0F0F0;
          border-radius: 50px;
          overflow: hidden;
          border: 2px solid #E0E0E0;
        }
        .goal-bar-fill {
          height: 100%;
          border-radius: 50px;
          transition: width 0.6s cubic-bezier(0.34,1.56,0.64,1);
        }
        .goal-note { font-size: 12px; font-weight: 700; color: #666; margin-top: 6px; text-align: center; }
        .ideal-section {
          background: linear-gradient(135deg, #F0FFF4, #E8F8F5);
          border-radius: 16px;
          padding: 14px 16px;
          border: 2px solid #A9DFBF;
        }
        .ideal-title { font-family: 'Fredoka One', sans-serif; font-size: 13px; color: #1E8449; margin-bottom: 10px; }
        .ideal-bars { display: flex; flex-direction: column; gap: 8px; }
        .ideal-row { display: flex; align-items: center; gap: 10px; }
        .ideal-label { font-size: 11px; font-weight: 700; color: #555; width: 80px; flex-shrink: 0; }
        .ideal-bar-bg {
          flex: 1;
          height: 10px;
          background: rgba(0,0,0,0.08);
          border-radius: 50px;
          position: relative;
          overflow: visible;
        }
        .ideal-bar-fill {
          height: 100%;
          border-radius: 50px;
        }
        .ideal-pct-label {
          position: absolute;
          right: -32px;
          top: -3px;
          font-size: 11px;
          font-weight: 800;
          color: #666;
        }
      `}</style>
    </div>
  );
}
