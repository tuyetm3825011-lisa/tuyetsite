import { foodDatabase, suggestions, FoodItem } from "../data/foodDatabase";

interface SuggestionPanelProps {
  activeMeal: string;
  onAddSuggestion: (food: FoodItem, grams: number) => void;
}

export default function SuggestionPanel({ activeMeal, onAddSuggestion }: SuggestionPanelProps) {
  const mealSuggestions = suggestions[activeMeal as keyof typeof suggestions] || suggestions.lunch;

  const mealLabels: Record<string, { label: string; emoji: string; color: string }> = {
    breakfast: { label: "Bữa sáng", emoji: "🌅", color: "#FF9F43" },
    lunch: { label: "Bữa trưa", emoji: "☀️", color: "#54A0FF" },
    dinner: { label: "Bữa tối", emoji: "🌙", color: "#5F27CD" },
    snack: { label: "Bữa phụ", emoji: "🍎", color: "#FF6B6B" },
  };
  const currentMeal = mealLabels[activeMeal] || mealLabels.lunch;

  return (
    <div className="suggestion-panel">
      <div className="suggestion-header">
        <h2 className="section-title">
          <span>💡</span> Gợi ý cho {currentMeal.emoji} {currentMeal.label}
        </h2>
        <p className="suggestion-desc">
          Những thực phẩm tốt nhất cho bữa này 👇
        </p>
      </div>

      <div className="suggestion-list">
        {mealSuggestions.map((sug, idx) => {
          const food = foodDatabase.find((f) => f.id === sug.foodId);
          if (!food) return null;

          return (
            <div key={idx} className="sug-card" style={{ "--sug-color": food.color } as React.CSSProperties}>
              <div className="sug-rank">{idx + 1}</div>
              <div className="sug-emoji-wrap">
                <span className="sug-emoji">{food.emoji}</span>
              </div>
              <div className="sug-info">
                <div className="sug-name">{food.name}</div>
                <div className="sug-reason">
                  <span>💬</span> {sug.reason}
                </div>
                <div className="sug-cal">{food.calories} kcal/100g</div>
              </div>
              <button
                className="sug-add-btn"
                style={{ background: food.color }}
                onClick={() => onAddSuggestion(food, 100)}
                title="Thêm 100g vào bữa ăn"
              >
                +
              </button>
            </div>
          );
        })}
      </div>

      {/* Nutrition tips */}
      <div className="nutrition-tips">
        <div className="tips-title">🌟 Mẹo dinh dưỡng hôm nay</div>
        <div className="tips-list">
          {getNutritionTips(activeMeal).map((tip, i) => (
            <div key={i} className="tip-item">
              <span className="tip-icon">{tip.icon}</span>
              <span className="tip-text">{tip.text}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .suggestion-panel {
          background: white;
          border-radius: 24px;
          padding: 20px;
          border: 3px solid #FFF0F6;
          box-shadow: 0 4px 0 #FFD0E8, 0 8px 24px rgba(255,107,155,0.08);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .suggestion-header {}
        .section-title {
          font-family: 'Fredoka One', sans-serif;
          font-size: 20px;
          color: #922B21;
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 4px;
        }
        .suggestion-desc { font-size: 12px; color: #999; font-weight: 600; margin: 0; }
        .suggestion-list { display: flex; flex-direction: column; gap: 8px; }
        .sug-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 16px;
          border: 2px solid #f0e6ff;
          background: white;
          transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
          position: relative;
          overflow: hidden;
        }
        .sug-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 4px;
          background: var(--sug-color);
          border-radius: 4px 0 0 4px;
        }
        .sug-card:hover {
          transform: translateX(4px);
          border-color: var(--sug-color);
          box-shadow: 0 4px 12px var(--sug-color)33;
        }
        .sug-rank {
          width: 22px; height: 22px;
          border-radius: 50%;
          background: var(--sug-color);
          color: white;
          font-size: 11px;
          font-weight: 900;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .sug-emoji-wrap {
          width: 40px; height: 40px;
          background: #f8f4ff;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border: 2px solid #ede9fe;
        }
        .sug-emoji { font-size: 22px; }
        .sug-info { flex: 1; min-width: 0; }
        .sug-name { font-size: 13px; font-weight: 800; color: #333; }
        .sug-reason { font-size: 11px; color: #888; font-weight: 600; line-height: 1.3; margin-top: 2px; }
        .sug-cal { font-size: 11px; color: #FF6B6B; font-weight: 700; margin-top: 2px; font-family: 'Fredoka One', sans-serif; }
        .sug-add-btn {
          width: 32px; height: 32px;
          border-radius: 50%;
          border: none;
          color: white;
          font-size: 22px;
          font-weight: 900;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 3px 0 rgba(0,0,0,0.15);
          transition: all 0.2s;
          line-height: 1;
          padding-bottom: 1px;
        }
        .sug-add-btn:hover { transform: scale(1.15) rotate(90deg); box-shadow: 0 5px 0 rgba(0,0,0,0.15); }
        .nutrition-tips {
          background: linear-gradient(135deg, #FFF8E7, #FFFBEB);
          border-radius: 16px;
          padding: 14px 16px;
          border: 2px solid #FCD34D;
        }
        .tips-title {
          font-family: 'Fredoka One', sans-serif;
          font-size: 14px;
          color: #B45309;
          margin-bottom: 10px;
        }
        .tips-list { display: flex; flex-direction: column; gap: 6px; }
        .tip-item {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 12px;
          color: #78350F;
          font-weight: 600;
          line-height: 1.4;
        }
        .tip-icon { font-size: 14px; flex-shrink: 0; margin-top: 1px; }
      `}</style>
    </div>
  );
}

function getNutritionTips(mealId: string) {
  const tips: Record<string, { icon: string; text: string }[]> = {
    breakfast: [
      { icon: "⏰", text: "Ăn sáng trong vòng 1 giờ sau khi thức dậy để kích hoạt trao đổi chất" },
      { icon: "💧", text: "Uống 1-2 ly nước ấm trước bữa sáng để thanh lọc cơ thể" },
      { icon: "🥣", text: "Kết hợp đạm + chất xơ để no lâu đến tận trưa" },
    ],
    lunch: [
      { icon: "🥗", text: "Nên có ít nhất 2 loại rau màu sắc khác nhau trong đĩa cơm trưa" },
      { icon: "🍚", text: "Giảm 1/2 lượng cơm, tăng rau xanh và đạm để giữ dáng tốt hơn" },
      { icon: "🚶", text: "Đi bộ nhẹ 10-15 phút sau bữa trưa giúp đốt cháy calo hiệu quả" },
    ],
    dinner: [
      { icon: "🌙", text: "Ăn tối trước 19h, tránh ăn tinh bột nhiều vào buổi tối" },
      { icon: "🐟", text: "Bữa tối lý tưởng gồm protein + rau xanh, hạn chế tinh bột" },
      { icon: "🫖", text: "Uống trà xanh không đường sau bữa tối giúp đốt mỡ nhẹ nhàng" },
    ],
    snack: [
      { icon: "⚖️", text: "Bữa phụ lý tưởng dưới 200 kcal, nên ăn vào khoảng 10h hoặc 15h" },
      { icon: "🌰", text: "Hạt hỗn hợp (hạnh nhân, óc chó) là lựa chọn tuyệt vời cho bữa phụ" },
      { icon: "🍎", text: "Trái cây tươi nguyên quả tốt hơn nước ép vì giữ nguyên chất xơ" },
    ],
  };
  return tips[mealId] || tips.lunch;
}
