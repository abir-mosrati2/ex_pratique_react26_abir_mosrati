import { useEffect, useMemo, useState } from 'react'
import { Alert, Col, Form, Row, Spinner } from 'react-bootstrap'
import { getProperties } from '../api'
import Property from './Property'

function Properties() {
  const [properties, setProperties] = useState([])
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchProperties = async () => {
    try {
      setLoading(true)
      const data = await getProperties()
      setProperties(data)
      setError('')
    } catch (e) {
      setError("Impossible de récupérer les propriétés.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProperties()
  }, [])

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const minOk = minPrice === '' || property.price >= Number(minPrice)
      const maxOk = maxPrice === '' || property.price <= Number(maxPrice)
      return minOk && maxOk
    })
  }, [properties, minPrice, maxPrice])

  return (
    <div>
      <h1 className="text-center fw-bold text-primary mb-4">Liste des propriétés</h1>

      <Row className="justify-content-center mb-4 g-2">
        <Col md={3}>
          <Form.Control
            type="number"
            placeholder="Prix minimum"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </Col>
        <Col md={3}>
          <Form.Control
            type="number"
            placeholder="Prix maximum"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </Col>
      </Row>

      {loading && <div className="text-center"><Spinner /></div>}
      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && (
        <Row className="justify-content-center g-4">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <Col md={6} lg={5} key={property.id}>
                <Property property={property} refreshProperties={fetchProperties} />
              </Col>
            ))
          ) : (
            <Col md={8}>
              <Alert variant="warning" className="text-center">Aucune propriété trouvée.</Alert>
            </Col>
          )}
        </Row>
      )}
    </div>
  )
}

export default Properties
