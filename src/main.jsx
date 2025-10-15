import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SortableTable from './SortableTable.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SortableTable/>
  </StrictMode>,
)
