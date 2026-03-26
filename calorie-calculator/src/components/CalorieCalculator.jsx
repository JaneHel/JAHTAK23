import { useState, useRef } from 'react'
import { analyzeFood } from '../api/analyzeFood'
import MealLog from './MealLog'
import './CalorieCalculator.css'

export default function CalorieCalculator() {
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(null) // { base64, mediaType, preview }
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [meals, setMeals] = useState([])
  const [dailyGoal, setDailyGoal] = useState(2000)
  const fileInputRef = useRef()

  const totalCalories = meals.reduce((sum, m) => sum + m.totalCalories, 0)
  const progressPercent = Math.min((totalCalories / dailyGoal) * 100, 100)

  function handleImageChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const dataUrl = ev.target.result
      const base64 = dataUrl.split(',')[1]
      setImage({ base64, mediaType: file.type, preview: dataUrl })
    }
    reader.readAsDataURL(file)
  }

  function removeImage() {
    setImage(null)
    fileInputRef.current.value = ''
  }

  async function handleAnalyze() {
    if (!description.trim() && !image) {
      setError('Kirjelda toitu või lisa pilt.')
      return
    }
    setError('')
    setLoading(true)
    try {
      const result = await analyzeFood({
        description: description.trim(),
        imageBase64: image?.base64,
        imageMediaType: image?.mediaType,
      })
      const meal = {
        id: Date.now(),
        time: new Date().toLocaleTimeString('et-EE', { hour: '2-digit', minute: '2-digit' }),
        description: description.trim() || 'Pildilt tuvastatud',
        imagePreview: image?.preview || null,
        items: result.items,
        totalCalories: result.totalCalories,
        notes: result.notes,
      }
      setMeals((prev) => [...prev, meal])
      setDescription('')
      setImage(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
    } catch (err) {
      setError('Viga analüüsimisel: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  function removeMeal(id) {
    setMeals((prev) => prev.filter((m) => m.id !== id))
  }

  function clearAll() {
    setMeals([])
  }

  const progressColor =
    progressPercent < 60 ? '#4ade80' : progressPercent < 90 ? '#facc15' : '#f87171'

  return (
    <div className="calculator">
      <header className="calc-header">
        <div className="header-icon">🥗</div>
        <h1>Kalorite Kalkulaator</h1>
        <p className="subtitle">Kirjelda või pildista, mis sõid – AI arvutab kalorid</p>
      </header>

      <div className="daily-progress">
        <div className="progress-header">
          <span className="progress-label">Tänane kogukaloreid</span>
          <div className="goal-input">
            <span>Eesmärk:</span>
            <input
              type="number"
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              min={500}
              max={5000}
              step={50}
            />
            <span>kcal</span>
          </div>
        </div>
        <div className="progress-numbers">
          <span className="total-cal" style={{ color: progressColor }}>
            {totalCalories}
          </span>
          <span className="goal-cal">/ {dailyGoal} kcal</span>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressPercent}%`, background: progressColor }}
          />
        </div>
        <div className="progress-remaining">
          {totalCalories <= dailyGoal
            ? `Veel ${dailyGoal - totalCalories} kcal eesmärgini`
            : `${totalCalories - dailyGoal} kcal üle eesmärgi`}
        </div>
      </div>

      <div className="input-section">
        <h2>Lisa eine</h2>

        <textarea
          className="food-input"
          placeholder="Kirjelda mida sõid, nt: „2 viilu leiba võiga, tass kohvi piimaga, õun" …"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />

        <div className="image-upload-area">
          {image ? (
            <div className="image-preview-container">
              <img src={image.preview} alt="Toit" className="food-preview" />
              <button className="remove-image" onClick={removeImage} title="Eemalda pilt">
                ✕
              </button>
            </div>
          ) : (
            <label className="upload-label" htmlFor="food-image">
              <span className="upload-icon">📷</span>
              <span>Lisa toidupilt</span>
              <input
                id="food-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                ref={fileInputRef}
                hidden
              />
            </label>
          )}
        </div>

        {error && <div className="error-msg">{error}</div>}

        <button
          className="analyze-btn"
          onClick={handleAnalyze}
          disabled={loading || (!description.trim() && !image)}
        >
          {loading ? (
            <>
              <span className="spinner" /> Analüüsin...
            </>
          ) : (
            <>Arvuta kalorid</>
          )}
        </button>
      </div>

      {meals.length > 0 && (
        <MealLog meals={meals} onRemoveMeal={removeMeal} onClearAll={clearAll} />
      )}
    </div>
  )
}
