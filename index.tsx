import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

const root = ReactDOM.createRoot(
  document.getElementById('root')!
)

root.render(
  <App />
)
