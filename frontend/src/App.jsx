import { Routes, Route } from 'react-router-dom'
import InvitationPage from './pages/InvitationPage'
import NotFound from './components/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/:slug" element={<InvitationPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
