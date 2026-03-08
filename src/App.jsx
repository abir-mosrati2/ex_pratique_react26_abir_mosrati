import { Container } from 'react-bootstrap'
import { Route, Routes } from 'react-router-dom'
import Properties from './components/Properties'
import ReservationForm from './components/ReservationForm'

function App() {
  return (
    <Container className="py-5">
      <Routes>
        <Route path="/" element={<Properties />} />
        <Route path="/reserve" element={<ReservationForm />} />
      </Routes>
    </Container>
  )
}

export default App
