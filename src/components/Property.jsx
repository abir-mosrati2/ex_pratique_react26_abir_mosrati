import { useState } from 'react'
import { Button, Card, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { updateProperty } from '../api'
import useRatingStore from '../store/useRatingStore'

function Property({ property, refreshProperties }) {
  const navigate = useNavigate()
  const [showRatingForm, setShowRatingForm] = useState(false)
  const [rating, setRating] = useState(1)
  const addRating = useRatingStore((state) => state.addRating)
  const average = useRatingStore((state) => state.getAverage(property.id))

  const handleReserve = async () => {
    await updateProperty(property.id, { views: property.views + 1 })
    await refreshProperties()
    navigate(`/reserve?id=${property.id}`)
  }

  const handleAddRating = () => {
    addRating(property.id, rating)
  }

  return (
    <Card className="shadow-sm border-0 h-100 text-center">
      <Card.Body>
        {average > 0 && (
          <h5 className="fw-bold mb-4">
            Moyenne des notes: {average % 1 === 0 ? average : average.toFixed(1)}
          </h5>
        )}

        <Card.Title className="fw-bold fs-4 mb-3">{property.name}</Card.Title>
        <Card.Text className="mb-2"><strong>Adresse:</strong> {property.address}</Card.Text>
        <Card.Text className="mb-2"><strong>Prix:</strong> {property.price} DT</Card.Text>
        <Card.Text className="mb-4"><strong>Nombre de Vue:</strong> {property.views}</Card.Text>

        {property.available ? (
          <Button variant="link" className="text-decoration-none" onClick={handleReserve}>
            Réserver la propriété
          </Button>
        ) : (
          <p className="text-danger fw-semibold">Non disponible</p>
        )}

        <div className="mt-3">
          <Button variant="outline-dark" size="sm" onClick={() => setShowRatingForm((prev) => !prev)}>
            Ajouter une évaluation
          </Button>
        </div>

        {showRatingForm && (
          <div className="mt-3">
            <Form.Select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="mb-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <option key={value} value={value}>Note {value}</option>
              ))}
            </Form.Select>
            <Button size="sm" onClick={handleAddRating}>Ajouter</Button>
          </div>
        )}
      </Card.Body>
    </Card>
  )
}

export default Property
