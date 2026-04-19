import { useState } from "react";
import { foodDatabase, foodCategories, FoodItem } from "../data/foodDatabase";

interface FoodSearchProps {
  onAddFood: (food: FoodItem, grams: number) => void;
}

export default function FoodSearch({ onAddFood }: FoodSearchProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [grams, setGrams] = useState(100);
  const [showModal, setShowModal] = useState(false);

  const filtered = foodDatabase.filter((f) => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === "all" || f.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const handleSelect = (food: FoodItem) => {
    setSelectedFood(food);
    setGrams(100);
    setShowModal(true);
  };

  const handleAdd = () => {
    if (selectedFood) {
      onAddFood(selectedFood, grams);
      setShowModal(false);
      setSelectedFood(null);
    }
  };

  const calcNutrient = (val: number) => ((val * grams) / 100).toFixed(1);

  return (
    <div className="food-search-container">
      <h2 className="section-title">
        <span>🔍</span> Tìm thực phẩm
      </h2>

      {/* Search box */}
      <div className="search-box">
        <span className="search-icon">🔎</span>
        <input
          type="text"
          placeholder="Nhập tên thực phẩm... (vd: gà, cá, bông cải)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        {search && (
          <button className="clear-btn" onClick={() => setSearch("")}>✕</button>
        )}
      </div>

      {/* Category filter */}
      <div className="category-scroll">
        {foodCategories.map((cat) => (
          <button
            key={cat.id}
            className={`cat-btn ${selectedCategory === cat.id ? "cat-active" : ""}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            <span>{cat.emoji}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Food grid */}
      <div className="food-grid">
        {filtered.map((food) => (
          <button
            key={food.id}
            className="food-card"
            onClick={() => handleSelect(food)}
            style={{ "--accent": food.color } as React.CSSProperties}
          >
            <div className="food-emoji-wrap">
              <span className="food-emoji">{food.emoji}</span>
            </div>
            <div className="food-name">{food.name}</div>
            <div className="food-cal">{food.calories} kcal</div>
            <div className="food-per">/ 100g</div>
            <div className="food-macros">
              <span className="macro-p">P: {food.protein}g</span>
              <span className="macro-c">C: {food.carbs}g</span>
              <span className="macro-f">F: {food.fat}g</span>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="no-result">
            <div style={{ fontSize: 48 }}>🤔</div>
            <p>Không tìm thấy thực phẩm này</p>
            <p style={{ fontSize: 12, color: "#aaa" }}>Thử từ khóa khác nhé!</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && selectedFood && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>

            <div className="modal-header" style={{ background: `${selectedFood.color}22`, borderBottom: `3px solid ${selectedFood.color}` }}>
              <div className="modal-emoji">{selectedFood.emoji}</div>
              <div>
                <h3 className="modal-food-name">{selectedFood.name}</h3>
                <p className="modal-food-role">{selectedFood.role}</p>
              </div>
            </div>

            {/* Gram input */}
            <div className="modal-gram-section">
              <label className="gram-label">⚖️ Khối lượng ăn</label>
              <div className="gram-input-row">
                <button className="gram-btn" onClick={() => setGrams(Math.max(10, grams - 10))}>−</button>
                <input
                  type="number"
                  className="gram-input"
                  value={grams}
                  min={1}
                  max={2000}
                  onChange={(e) => setGrams(Number(e.target.value))}
                />
                <span className="gram-unit">gam</span>
                <button className="gram-btn" onClick={() => setGrams(grams + 10)}>+</button>
              </div>
              <div className="gram-presets">
                {[30, 50, 100, 150, 200, 300].map((g) => (
                  <button
                    key={g}
                    className={`preset-btn ${grams === g ? "preset-active" : ""}`}
                    onClick={() => setGrams(g)}
                  >
                    {g}g
                  </button>
                ))}
              </div>
            </div>

            {/* Nutrition preview */}
            <div className="modal-nutrition">
              <div className="nutrition-cal-big">
                <span style={{ fontSize: 32 }}>🔥</span>
                <div>
                  <div className="nutrition-cal-num">{calcNutrient(selectedFood.calories)}</div>
                  <div className="nutrition-cal-label">kcal</div>
                </div>
              </div>
              <div className="nutrition-macros">
                <div className="nutr-item nutr-protein">
                  <span className="nutr-icon">💪</span>
                  <span className="nutr-val">{calcNutrient(selectedFood.protein)}g</span>
                  <span className="nutr-name">Đạm</span>
                </div>
                <div className="nutr-item nutr-carb">
                  <span className="nutr-icon">⚡</span>
                  <span className="nutr-val">{calcNutrient(selectedFood.carbs)}g</span>
                  <span className="nutr-name">Tinh bột</span>
                </div>
                <div className="nutr-item nutr-fat">
                  <span className="nutr-icon">🧈</span>
                  <span className="nutr-val">{calcNutrient(selectedFood.fat)}g</span>
                  <span className="nutr-name">Chất béo</span>
                </div>
                <div className="nutr-item nutr-fiber">
                  <span className="nutr-icon">🌾</span>
                  <span className="nutr-val">{calcNutrient(selectedFood.fiber)}g</span>
                  <span className="nutr-name">Chất xơ</span>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="modal-benefits">
              <h4 className="benefits-title">✨ Lợi ích cho cơ thể</h4>
              <div className="benefits-grid">
                {selectedFood.benefits.map((b, i) => (
                  <div key={i} className="benefit-tag">
                    <span style={{ marginRight: 4 }}>✅</span>{b}
                  </div>
                ))}
              </div>
            </div>

            <button
              className="add-btn"
              onClick={handleAdd}
              style={{ background: `linear-gradient(135deg, ${selectedFood.color}, ${selectedFood.color}cc)` }}
            >
              <span style={{ fontSize: 20 }}>➕</span> Thêm vào bữa ăn
            </button>
          </div>
        </div>
      )}

      <style>{`
        .food-search-container {
          background: white;
          border-radius: 24px;
          padding: 24px;
          border: 3px solid #f0e6ff;
          box-shadow: 0 4px 0 #e0d0f0, 0 8px 24px rgba(118,75,162,0.08);
        }
        .section-title {
          font-family: 'Fredoka One', sans-serif;
          font-size: 22px;
          color: #5B2C6F;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }
        .search-box {
          display: flex;
          align-items: center;
          background: #f8f4ff;
          border-radius: 50px;
          padding: 10px 16px;
          border: 2.5px solid #ddd6fe;
          margin-bottom: 14px;
          gap: 8px;
        }
        .search-icon { font-size: 18px; }
        .search-input {
          flex: 1;
          border: none;
          background: transparent;
          outline: none;
          font-size: 14px;
          font-family: 'Nunito', sans-serif;
          color: #333;
        }
        .clear-btn {
          background: #ddd;
          border: none;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          cursor: pointer;
          font-size: 11px;
          color: #666;
        }
        .category-scroll {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 8px;
          margin-bottom: 16px;
          scrollbar-width: none;
        }
        .category-scroll::-webkit-scrollbar { display: none; }
        .cat-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 14px;
          border-radius: 50px;
          border: 2px solid #e0d0f0;
          background: white;
          white-space: nowrap;
          font-size: 13px;
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          color: #666;
          cursor: pointer;
          transition: all 0.2s;
        }
        .cat-btn:hover { border-color: #a78bfa; color: #7c3aed; }
        .cat-active {
          background: linear-gradient(135deg, #7c3aed, #a78bfa) !important;
          border-color: #7c3aed !important;
          color: white !important;
          box-shadow: 0 3px 0 #5b21b6;
          transform: translateY(-1px);
        }
        .food-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
          gap: 12px;
          max-height: 380px;
          overflow-y: auto;
          padding: 4px;
          scrollbar-width: thin;
          scrollbar-color: #ddd transparent;
        }
        .food-card {
          background: white;
          border: 2.5px solid #f0e6ff;
          border-radius: 18px;
          padding: 12px 8px;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          position: relative;
          overflow: hidden;
        }
        .food-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: var(--accent, #a78bfa);
          border-radius: 18px 18px 0 0;
        }
        .food-card:hover {
          transform: translateY(-4px) scale(1.02);
          border-color: var(--accent, #a78bfa);
          box-shadow: 0 6px 0 var(--accent, #a78bfa)44, 0 10px 20px rgba(0,0,0,0.1);
        }
        .food-emoji-wrap {
          width: 50px; height: 50px;
          background: #f8f4ff;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #e0d0f0;
        }
        .food-emoji { font-size: 26px; }
        .food-name {
          font-size: 12px;
          font-weight: 800;
          color: #333;
          text-align: center;
          line-height: 1.2;
        }
        .food-cal {
          font-family: 'Fredoka One', sans-serif;
          font-size: 16px;
          color: #FF6B6B;
        }
        .food-per { font-size: 10px; color: #aaa; margin-top: -4px; }
        .food-macros {
          display: flex;
          gap: 3px;
          font-size: 9px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .macro-p { color: #2ECC71; font-weight: 700; }
        .macro-c { color: #F39C12; font-weight: 700; }
        .macro-f { color: #E74C3C; font-weight: 700; }
        .no-result {
          grid-column: 1/-1;
          text-align: center;
          padding: 40px;
          color: #999;
          font-weight: 700;
        }
        /* Modal */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .modal-box {
          background: white;
          border-radius: 28px;
          width: 100%;
          max-width: 480px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          animation: slideUp 0.3s cubic-bezier(0.34,1.56,0.64,1);
          position: relative;
          border: 3px solid #f0e6ff;
        }
        @keyframes slideUp { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .modal-close {
          position: absolute;
          top: 12px; right: 12px;
          width: 32px; height: 32px;
          border-radius: 50%;
          border: 2px solid #ddd;
          background: white;
          cursor: pointer;
          font-size: 14px;
          z-index: 1;
          color: #666;
        }
        .modal-header {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          border-radius: 24px 24px 0 0;
        }
        .modal-emoji { font-size: 52px; }
        .modal-food-name {
          font-family: 'Fredoka One', sans-serif;
          font-size: 22px;
          color: #333;
          margin: 0;
        }
        .modal-food-role { font-size: 13px; color: #666; font-weight: 600; margin: 4px 0 0; }
        .modal-gram-section { padding: 16px 20px; border-bottom: 2px dashed #f0e6ff; }
        .gram-label { display: block; font-size: 13px; font-weight: 800; color: #5B2C6F; margin-bottom: 10px; }
        .gram-input-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }
        .gram-btn {
          width: 38px; height: 38px;
          border-radius: 50%;
          border: 2.5px solid #ddd6fe;
          background: #f8f4ff;
          font-size: 20px;
          cursor: pointer;
          font-family: 'Fredoka One', sans-serif;
          color: #7c3aed;
          transition: all 0.2s;
        }
        .gram-btn:hover { background: #7c3aed; color: white; border-color: #7c3aed; }
        .gram-input {
          width: 80px;
          text-align: center;
          border: 2.5px solid #ddd6fe;
          border-radius: 12px;
          padding: 8px;
          font-size: 20px;
          font-family: 'Fredoka One', sans-serif;
          color: #333;
          outline: none;
        }
        .gram-unit { font-size: 14px; font-weight: 700; color: #666; }
        .gram-presets { display: flex; gap: 6px; flex-wrap: wrap; }
        .preset-btn {
          padding: 4px 12px;
          border-radius: 50px;
          border: 2px solid #ddd;
          background: white;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          color: #666;
        }
        .preset-btn:hover, .preset-active {
          background: #7c3aed;
          border-color: #7c3aed;
          color: white;
        }
        .modal-nutrition {
          padding: 16px 20px;
          display: flex;
          gap: 16px;
          align-items: center;
          border-bottom: 2px dashed #f0e6ff;
        }
        .nutrition-cal-big {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #fff7ed;
          padding: 12px 16px;
          border-radius: 16px;
          border: 2px solid #fed7aa;
        }
        .nutrition-cal-num { font-family: 'Fredoka One', sans-serif; font-size: 28px; color: #EA580C; line-height: 1; }
        .nutrition-cal-label { font-size: 11px; color: #999; font-weight: 700; }
        .nutrition-macros { display: flex; gap: 8px; flex-wrap: wrap; flex: 1; }
        .nutr-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 8px 12px;
          border-radius: 12px;
          flex: 1;
          min-width: 55px;
        }
        .nutr-protein { background: #F0FFF4; border: 2px solid #86EFAC; }
        .nutr-carb { background: #FFFBEB; border: 2px solid #FCD34D; }
        .nutr-fat { background: #FFF1F2; border: 2px solid #FDA4AF; }
        .nutr-fiber { background: #F0F9FF; border: 2px solid #7DD3FC; }
        .nutr-icon { font-size: 16px; }
        .nutr-val { font-family: 'Fredoka One', sans-serif; font-size: 15px; color: #333; }
        .nutr-name { font-size: 10px; color: #666; font-weight: 700; }
        .modal-benefits { padding: 16px 20px; }
        .benefits-title { font-size: 14px; font-weight: 800; color: #5B2C6F; margin: 0 0 10px; }
        .benefits-grid { display: flex; flex-wrap: wrap; gap: 6px; }
        .benefit-tag {
          background: #f8f4ff;
          border: 2px solid #ddd6fe;
          border-radius: 50px;
          padding: 4px 12px;
          font-size: 12px;
          font-weight: 700;
          color: #5B2C6F;
        }
        .add-btn {
          width: calc(100% - 40px);
          margin: 0 20px 20px;
          padding: 14px;
          border: none;
          border-radius: 16px;
          color: white;
          font-family: 'Fredoka One', sans-serif;
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 4px 0 rgba(0,0,0,0.2);
          transition: all 0.2s;
        }
        .add-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 0 rgba(0,0,0,0.2); }
        .add-btn:active { transform: translateY(2px); box-shadow: 0 2px 0 rgba(0,0,0,0.2); }
      `}</style>
    </div>
  );
}
