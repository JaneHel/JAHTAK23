import './MealLog.css'

export default function MealLog({ meals, onRemoveMeal, onClearAll }) {
  return (
    <div className="meal-log">
      <div className="meal-log-header">
        <h2>Tänased eineid</h2>
        <button className="clear-btn" onClick={onClearAll}>
          Tühjenda kõik
        </button>
      </div>

      <div className="meal-list">
        {[...meals].reverse().map((meal) => (
          <div className="meal-card" key={meal.id}>
            <div className="meal-card-header">
              <span className="meal-time">{meal.time}</span>
              <span className="meal-total-cal">{meal.totalCalories} kcal</span>
              <button
                className="remove-meal-btn"
                onClick={() => onRemoveMeal(meal.id)}
                title="Eemalda eine"
              >
                ✕
              </button>
            </div>

            {meal.imagePreview && (
              <img src={meal.imagePreview} alt="Eine" className="meal-image" />
            )}

            {meal.description && (
              <p className="meal-description">"{meal.description}"</p>
            )}

            <table className="meal-items-table">
              <thead>
                <tr>
                  <th>Toiduaine</th>
                  <th>Kogus</th>
                  <th>Kalorid</th>
                </tr>
              </thead>
              <tbody>
                {meal.items.map((item, i) => (
                  <tr key={i}>
                    <td>{item.name}</td>
                    <td className="portion">{item.portion}</td>
                    <td className="cal-cell">{item.calories} kcal</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={2}>Kokku</td>
                  <td className="cal-cell total-row">{meal.totalCalories} kcal</td>
                </tr>
              </tfoot>
            </table>

            {meal.notes && <p className="meal-notes">ℹ️ {meal.notes}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
