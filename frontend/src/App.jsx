import { useState } from 'react'

function App() {
  const [formData, setFormData] = useState({
    age: '',
    monthly_spend: '',
    tenure: '',
    plan_type: '',
    support_calls: '',
    last_login_days: ''
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    const payload = {
      age: parseInt(formData.age),
      monthly_spend: parseFloat(formData.monthly_spend),
      plan_type: formData.plan_type
    }

    if (formData.tenure) payload.tenure = parseFloat(formData.tenure)
    if (formData.support_calls) payload.support_calls = parseFloat(formData.support_calls)
    if (formData.last_login_days) payload.last_login_days = parseFloat(formData.last_login_days)

    try {
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        let msg = `Error: ${response.statusText}`
        try {
          const errData = await response.json()
          msg = Array.isArray(errData.detail) 
            ? errData.detail.map(e => `${e.loc.join('.')}: ${e.msg}`).join(', ')
            : errData.detail || msg
        } catch(e) {}
        throw new Error(msg)
      }

      const data = await response.json()
      setTimeout(() => {
        setResult(data.churn)
        setLoading(false)
      }, 600)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      age: '',
      monthly_spend: '',
      tenure: '',
      plan_type: '',
      support_calls: '',
      last_login_days: ''
    })
    setResult(null)
    setError(null)
  }

  return (
    <>
      <div className="background-elements">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      
      <div className="container">
        <div className="glass-panel main-panel">
          <div className="header">
            <h1>Churn Predictor <span className="badge">AI Model</span></h1>
            <p>Enter customer details below to predict their loyalty status.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="input-group full-width">
              <label htmlFor="age">Age <span className="required">*</span></label>
              <input type="number" id="age" name="age" value={formData.age} onChange={handleChange} required min="1" placeholder="e.g. 34" />
            </div>
            
            <div className="input-group full-width">
              <label htmlFor="monthly_spend">Monthly Spend ($) <span className="required">*</span></label>
              <input type="number" id="monthly_spend" name="monthly_spend" value={formData.monthly_spend} onChange={handleChange} required min="0" step="0.01" placeholder="e.g. 774.50" />
            </div>
            
            <div className="input-group">
              <label htmlFor="tenure">Tenure (Months)</label>
              <input type="number" id="tenure" name="tenure" value={formData.tenure} onChange={handleChange} min="0" step="0.1" placeholder="Optional" />
            </div>
            
            <div className="input-group">
              <label htmlFor="plan_type">Plan Type <span className="required">*</span></label>
              <select id="plan_type" name="plan_type" value={formData.plan_type} onChange={handleChange} required>
                <option value="" disabled>Select plan</option>
                <option value="basic">Basic</option>
                <option value="premium">Premium</option>
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="support_calls">Support Calls</label>
              <input type="number" id="support_calls" name="support_calls" value={formData.support_calls} onChange={handleChange} min="0" step="0.1" placeholder="Optional" />
            </div>

            <div className="input-group">
              <label htmlFor="last_login_days">Days Since Last Login</label>
              <input type="number" id="last_login_days" name="last_login_days" value={formData.last_login_days} onChange={handleChange} min="0" step="0.1" placeholder="Optional" />
            </div>
            
            <div className="full-width" style={{marginTop: '1rem'}}>
              {error && <div className="error-message">{error}</div>}
              <button type="submit" className={`submit-btn ${loading ? 'loading' : ''}`} disabled={loading}>
                <span className="btn-text">Predict Churn</span>
                <div className="spinner"></div>
              </button>
            </div>
          </form>
        </div>
        
        {result && (
          <div className="glass-panel result-panel fade-in">
            <h2>Prediction Result</h2>
            <div className={`result-circle ${result.toLowerCase() === 'yes' ? 'churn-yes' : 'churn-no'}`}>
              <span>{result.toUpperCase()}</span>
            </div>
            <p className="result-description">
              {result.toLowerCase() === 'yes' 
                ? <span><strong>High Risk!</strong> This customer exhibits patterns consistent with churn behavior. Urgent retention strategies are advised.</span>
                : <span><strong>Safe.</strong> This customer is likely to remain loyal. Keep providing excellent service!</span>
              }
            </p>
            <button type="button" onClick={resetForm} className="reset-btn">Analyze New Customer</button>
          </div>
        )}
      </div>
    </>
  )
}

export default App
