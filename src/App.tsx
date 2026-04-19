import { useState } from "react";
import Header from "./components/Header";
import FoodSearch from "./components/FoodSearch";
import MealTracker, { MealEntry } from "./components/MealTracker";
import SuggestionPanel from "./components/SuggestionPanel";
import NutritionChart from "./components/NutritionChart";
import GoalSettings from "./components/GoalSettings";
import { FoodItem } from "./data/foodDatabase";

export default function App() {
  const [dailyGoal, setDailyGoal] = useState(1500);
  const [activeMeal, setActiveMeal] = useState("breakfast");
  const [meals, setMeals] = useState<Record<string, MealEntry[]>>({
    breakfast: [],
    lunch: [],
    dinner: [],
    snack: [],
  });
  const [activeTab, setActiveTab] = useState<"tracker" | "chart" | "goal">("tracker");

  const totalCalories = Object.values(meals).flat().reduce((sum, e) => sum + e.calories, 0);

  const handleAddFood = (food: FoodItem, grams: number) => {
    const factor = grams / 100;
    const entry: MealEntry = {
      id: `${food.id}-${Date.now()}`,
      food,
      grams,
      calories: food.calories * factor,
      protein: food.protein * factor,
      carbs: food.carbs * factor,
      fat: food.fat * factor,
    };
    setMeals((prev) => ({
      ...prev,
      [activeMeal]: [...(prev[activeMeal] || []), entry],
    }));
  };

  const handleRemoveEntry = (mealId: string, entryId: string) => {
    setMeals((prev) => ({
      ...prev,
      [mealId]: prev[mealId].filter((e) => e.id !== entryId),
    }));
  };

  const handleAddSuggestion = (food: FoodItem, grams: number) => {
    handleAddFood(food, grams);
  };

  return (
    <div className="app-wrapper">
      {/* Floating decorations */}
      <div className="deco deco-1">🥗</div>
      <div className="deco deco-2">🍎</div>
      <div className="deco deco-3">🥑</div>
      <div className="deco deco-4">🐟</div>
      <div className="deco deco-5">🥦</div>
      <div className="deco deco-6">🍳</div>

      <Header totalCalories={totalCalories} dailyGoal={dailyGoal} />

      <main className="main-content">
        {/* Left column: food search always visible */}
        <div className="left-col">
          <FoodSearch onAddFood={handleAddFood} />
        </div>

        {/* Right column: tabs */}
        <div className="right-col">
          {/* Tab nav */}
          <div className="tab-nav">
            <button
              className={`tab-nav-btn ${activeTab === "tracker" ? "tab-nav-active" : ""}`}
              onClick={() => setActiveTab("tracker")}
            >
              🍽️ Nhật ký
            </button>
            <button
              className={`tab-nav-btn ${activeTab === "chart" ? "tab-nav-active" : ""}`}
              onClick={() => setActiveTab("chart")}
            >
              📊 Phân tích
            </button>
            <button
              className={`tab-nav-btn ${activeTab === "goal" ? "tab-nav-active" : ""}`}
              onClick={() => setActiveTab("goal")}
            >
              ⚙️ Mục tiêu
            </button>
          </div>

          {activeTab === "tracker" && (
            <div className="tab-content" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <MealTracker
                meals={meals}
                activeMeal={activeMeal}
                onSetActiveMeal={setActiveMeal}
                onRemoveEntry={handleRemoveEntry}
              />
              <SuggestionPanel
                activeMeal={activeMeal}
                onAddSuggestion={handleAddSuggestion}
              />
            </div>
          )}

          {activeTab === "chart" && (
            <div className="tab-content">
              <NutritionChart meals={meals} dailyGoal={dailyGoal} />
            </div>
          )}

          {activeTab === "goal" && (
            <div className="tab-content">
              <GoalSettings dailyGoal={dailyGoal} onGoalChange={setDailyGoal} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-inner">
          <span>🥗 CalorieCute</span>
          <span>·</span>
          <span>Ăn đúng · Sống khỏe · Dáng đẹp 💪</span>
          <span>·</span>
          <span>Made with ❤️ by Nutrition Expert</span>
        </div>
      </footer>

      <style>{`
        * { box-sizing: border-box; }
        body {
          font-family: 'Nunito', 'Segoe UI', sans-serif;
          margin: 0;
          background: #F5F0FF;
          min-height: 100vh;
        }
        .app-wrapper {
          min-height: 100vh;
          background: linear-gradient(160deg, #F5F0FF 0%, #FFF0F6 30%, #F0FAFF 60%, #F0FFF4 100%);
          position: relative;
          overflow-x: hidden;
        }
        /* Floating decorations */
        .deco {
          position: fixed;
          font-size: 40px;
          opacity: 0.08;
          pointer-events: none;
          z-index: 0;
          animation: floatDeco 8s ease-in-out infinite;
          user-select: none;
        }
        .deco-1 { top: 15%; left: 2%; animation-delay: 0s; }
        .deco-2 { top: 40%; left: 1%; animation-delay: 1.5s; font-size: 35px; }
        .deco-3 { top: 70%; left: 3%; animation-delay: 3s; }
        .deco-4 { top: 20%; right: 2%; animation-delay: 0.8s; font-size: 38px; }
        .deco-5 { top: 55%; right: 1.5%; animation-delay: 2.2s; }
        .deco-6 { top: 82%; right: 3%; animation-delay: 4s; font-size: 35px; }
        @keyframes floatDeco {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        .main-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px 16px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          position: relative;
          z-index: 1;
        }
        @media (max-width: 768px) {
          .main-content {
            grid-template-columns: 1fr;
          }
        }
        .left-col, .right-col { display: flex; flex-direction: column; gap: 16px; }
        .tab-nav {
          display: flex;
          gap: 8px;
          background: white;
          border-radius: 16px;
          padding: 6px;
          border: 3px solid #EDE9FE;
          box-shadow: 0 3px 0 #DDD6FE;
        }
        .tab-nav-btn {
          flex: 1;
          padding: 10px 8px;
          border-radius: 12px;
          border: none;
          background: transparent;
          font-family: 'Nunito', sans-serif;
          font-size: 13px;
          font-weight: 800;
          color: #888;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
        }
        .tab-nav-btn:hover { color: #7c3aed; background: #F5F3FF; }
        .tab-nav-active {
          background: linear-gradient(135deg, #7c3aed, #a78bfa) !important;
          color: white !important;
          box-shadow: 0 3px 0 #5b21b6;
          transform: translateY(-1px);
        }
        .tab-content { display: flex; flex-direction: column; gap: 16px; }
        .app-footer {
          background: rgba(255,255,255,0.8);
          backdrop-filter: blur(10px);
          border-top: 2px solid rgba(167,139,250,0.2);
          padding: 16px;
          margin-top: 24px;
        }
        .footer-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-size: 13px;
          font-weight: 700;
          color: #888;
          flex-wrap: wrap;
        }
        /* Scrollbar styling */
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD6FE; border-radius: 50px; }
        ::-webkit-scrollbar-thumb:hover { background: #A78BFA; }
        /* Cartoon pop-in animation */
        .left-col > *, .right-col > * {
          animation: popIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes popIn {
          from { transform: scale(0.9) translateY(10px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
