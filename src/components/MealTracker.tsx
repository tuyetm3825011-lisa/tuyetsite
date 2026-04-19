import { FoodItem, mealTypes } from "../data/foodDatabase";

export interface MealEntry {
  id: string;
  food: FoodItem;
  grams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface MealTrackerProps {
  meals: Record<string, MealEntry[]>;
  activeMeal: string;
  onSetActiveMeal: (id: string) => void;
  onRemoveEntry: (mealId: string, entryId: string) => void;
}

export default function MealTracker({ meals, activeMeal, onSetActiveMeal, onRemoveEntry }: MealTrackerProps) {
  const getMealCalories = (mealId: string) =>
    (meals[mealId] || []).reduce((sum, e) => sum + e.calories, 0);

  const getMealProtein = (mealId: string) =>
    (meals[mealId] || []).reduce((sum, e) => sum + e.protein, 0);
  const getMealCarbs = (mealId: string) =>
    (meals[mealId] || []).reduce((sum, e) => sum + e.carbs, 0);
  const getMealFat = (mealId: string) =>
    (meals[mealId] || []).reduce((sum, e) => sum + e.fat, 0);

  const activeMealData = mealTypes.find((m) => m.id === activeMeal)!;
  const activeEntries = meals[activeMeal] || [];

  return (
    <div className="meal-tracker">
      <h2 className="section-title">
        <span>🍽️</span> Nhật ký bữa ăn
      </h2>

      {/* Meal tabs */}
      <div className="meal-tabs">
        {mealTypes.map((meal) => {
          const cal = getMealCalories(meal.id);
          const pct = Math.min((cal / meal.targetCalories) * 100, 100);
          return (
            <button
              key={meal.id}
              className={`meal-tab ${activeMeal === meal.id ? "meal-tab-active" : ""}`}
              style={{
                "--meal-color": meal.color,
                "--pct": `${pct}%`,
              } as React.CSSProperties}
              onClick={() => onSetActiveMeal(meal.id)}
            >
              <span className="tab-emoji">{meal.emoji}</span>
              <span className="tab-label">{meal.label}</span>
              <span className="tab-cal">{cal.toFixed(0)} kcal</span>
              <div className="tab-progress">
                <div className="tab-progress-fill" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active meal content */}
      <div className="meal-content">
        <div className="meal-content-header">
          <div>
            <h3 className="meal-content-title">
              {activeMealData.emoji} {activeMealData.label}
            </h3>
            <p className="meal-content-sub">Mục tiêu: {activeMealData.targetCalories} kcal</p>
          </div>
          <div className="meal-summary-badges">
            <div className="badge-item badge-cal">
              🔥 <strong>{getMealCalories(activeMeal).toFixed(0)}</strong> kcal
            </div>
            <div className="badge-item badge-pro">
              💪 <strong>{getMealProtein(activeMeal).toFixed(1)}g</strong> Đạm
            </div>
            <div className="badge-item badge-carb">
              ⚡ <strong>{getMealCarbs(activeMeal).toFixed(1)}g</strong> Carb
            </div>
            <div className="badge-item badge-fat">
              🧈 <strong>{getMealFat(activeMeal).toFixed(1)}g</strong> Fat
            </div>
          </div>
        </div>

        {activeEntries.length === 0 ? (
          <div className="empty-meal">
            <div style={{ fontSize: 56 }}>🍽️</div>
            <p className="empty-title">Chưa có thực phẩm nào</p>
            <p className="empty-sub">Tìm và thêm thực phẩm từ danh sách bên cạnh nhé!</p>
          </div>
        ) : (
          <div className="entry-list">
            {activeEntries.map((entry) => (
              <div key={entry.id} className="entry-item">
                <div className="entry-emoji-wrap">
                  <span style={{ fontSize: 28 }}>{entry.food.emoji}</span>
                </div>
                <div className="entry-info">
                  <div className="entry-name">{entry.food.name}</div>
                  <div className="entry-grams">{entry.grams}g</div>
                  <div className="entry-macros-row">
                    <span className="em-p">P: {entry.protein.toFixed(1)}g</span>
                    <span className="em-c">C: {entry.carbs.toFixed(1)}g</span>
                    <span className="em-f">F: {entry.fat.toFixed(1)}g</span>
                  </div>
                </div>
                <div className="entry-cal-col">
                  <div className="entry-cal-num">{entry.calories.toFixed(0)}</div>
                  <div className="entry-cal-unit">kcal</div>
                </div>
                <button
                  className="entry-remove"
                  onClick={() => onRemoveEntry(activeMeal, entry.id)}
                  title="Xóa"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .meal-tracker {
          background: white;
          border-radius: 24px;
          padding: 24px;
          border: 3px solid #FFF0E6;
          box-shadow: 0 4px 0 #FFD9C0, 0 8px 24px rgba(255,107,107,0.08);
        }
        .section-title {
          font-family: 'Fredoka One', sans-serif;
          font-size: 22px;
          color: #C0392B;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }
        .meal-tabs {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          margin-bottom: 16px;
        }
        .meal-tab {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: 10px 6px;
          border-radius: 16px;
          border: 2.5px solid #eee;
          background: white;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
          position: relative;
          overflow: hidden;
        }
        .meal-tab::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 4px;
          background: var(--meal-color);
          transform: scaleX(0);
          transition: transform 0.3s;
        }
        .meal-tab-active {
          border-color: var(--meal-color) !important;
          background: var(--meal-color)11 !important;
          transform: translateY(-3px);
          box-shadow: 0 4px 0 var(--meal-color)44;
        }
        .meal-tab-active::after { transform: scaleX(1); }
        .meal-tab:hover { border-color: var(--meal-color); }
        .tab-emoji { font-size: 22px; }
        .tab-label { font-size: 11px; font-weight: 800; color: #333; }
        .tab-cal {
          font-family: 'Fredoka One', sans-serif;
          font-size: 14px;
          color: var(--meal-color);
        }
        .tab-progress {
          width: 100%;
          height: 4px;
          background: #eee;
          border-radius: 50px;
          overflow: hidden;
        }
        .tab-progress-fill {
          height: 100%;
          width: var(--pct, 0%);
          background: var(--meal-color);
          border-radius: 50px;
          transition: width 0.5s;
        }
        .meal-content {
          background: #FAFAFA;
          border-radius: 18px;
          padding: 16px;
          border: 2px dashed #eee;
          min-height: 200px;
        }
        .meal-content-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 14px;
          flex-wrap: wrap;
          gap: 10px;
        }
        .meal-content-title {
          font-family: 'Fredoka One', sans-serif;
          font-size: 18px;
          color: #333;
          margin: 0;
        }
        .meal-content-sub { font-size: 12px; color: #999; margin: 2px 0 0; font-weight: 600; }
        .meal-summary-badges { display: flex; gap: 6px; flex-wrap: wrap; }
        .badge-item {
          padding: 4px 10px;
          border-radius: 50px;
          font-size: 12px;
          font-weight: 700;
        }
        .badge-cal { background: #FFF7ED; color: #EA580C; border: 2px solid #FED7AA; }
        .badge-pro { background: #F0FFF4; color: #16A34A; border: 2px solid #86EFAC; }
        .badge-carb { background: #FFFBEB; color: #D97706; border: 2px solid #FCD34D; }
        .badge-fat { background: #FFF1F2; color: #BE123C; border: 2px solid #FDA4AF; }
        .empty-meal {
          text-align: center;
          padding: 40px 20px;
          color: #ccc;
        }
        .empty-title { font-family: 'Fredoka One', sans-serif; font-size: 18px; color: #bbb; margin: 10px 0 4px; }
        .empty-sub { font-size: 13px; color: #ccc; }
        .entry-list { display: flex; flex-direction: column; gap: 8px; }
        .entry-item {
          display: flex;
          align-items: center;
          gap: 12px;
          background: white;
          border-radius: 14px;
          padding: 10px 14px;
          border: 2px solid #f0e6ff;
          transition: all 0.2s;
        }
        .entry-item:hover { border-color: #a78bfa; box-shadow: 0 2px 8px rgba(167,139,250,0.2); }
        .entry-emoji-wrap {
          width: 44px; height: 44px;
          background: #f8f4ff;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .entry-info { flex: 1; min-width: 0; }
        .entry-name { font-size: 13px; font-weight: 800; color: #333; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .entry-grams { font-size: 11px; color: #999; font-weight: 600; }
        .entry-macros-row { display: flex; gap: 6px; margin-top: 2px; }
        .em-p { font-size: 10px; font-weight: 700; color: #16A34A; }
        .em-c { font-size: 10px; font-weight: 700; color: #D97706; }
        .em-f { font-size: 10px; font-weight: 700; color: #BE123C; }
        .entry-cal-col { text-align: center; flex-shrink: 0; }
        .entry-cal-num { font-family: 'Fredoka One', sans-serif; font-size: 20px; color: #FF6B6B; line-height: 1; }
        .entry-cal-unit { font-size: 10px; color: #aaa; font-weight: 700; }
        .entry-remove {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 18px;
          opacity: 0.4;
          transition: opacity 0.2s;
          flex-shrink: 0;
          padding: 4px;
          border-radius: 8px;
        }
        .entry-remove:hover { opacity: 1; background: #FFF1F2; }
      `}</style>
    </div>
  );
}
