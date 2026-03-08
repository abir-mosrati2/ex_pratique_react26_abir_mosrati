import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo, useState } from 'react'
import { Alert, Button, Card, Form, Spinner } from 'react-bootstrap'
import { useForm } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { getPropertyById, updateProperty } from '../api'

const schema = z.object({
  fullName: z.string().min(3, 'Nom obligatoire'),
  phone: z.string().min(8, 'Numéro invalide'),
  startDate: z.string().min(1, 'Date de début obligatoire'),
  endDate: z.string().min(1, 'Date de fin obligatoire'),
}).refine((data) => new Date(data.endDate) > new Date(data.startDate), {
  message: 'La date de fin doit être supérieure à la date de début',
  path: ['endDate'],
})

function ReservationForm() {
  const [searchParams] = useSearchParams()
  const propertyId = searchParams.get('id')
  const navigate = useNavigate()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [confirmation, setConfirmation] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: 'Foulen Ben Foulen',
      phone: '+21600000000',
      startDate: '',
      endDate: '',
    },
  })

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const data = await getPropertyById(propertyId)
        setProperty(data)
      } finally {
        setLoading(false)
      }
    }

    if (propertyId) {
      fetchProperty()
    } else {
      setLoading(false)
    }
  }, [propertyId])

  const startDate = watch('startDate')
  const endDate = watch('endDate')

  const totalPrice = useMemo(() => {
    if (!property || !startDate || !endDate) return 0
    const duration = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24))
    if (duration <= 0 || Number.isNaN(duration)) return 0
    return duration * property.price
  }, [property, startDate, endDate])

  const onSubmit = async (data) => {
    const duration = Math.ceil((new Date(data.endDate) - new Date(data.startDate)) / (1000 * 60 * 60 * 24))
    const price = duration * property.price

    await updateProperty(property.id, { available: false })
    reset({
      fullName: '',
      phone: '',
      startDate: '',
      endDate: '',
    })
    setConfirmation(`Mr|Mme ${data.fullName} votre réservation pour la propriété ${property.name} est confirmée pour un prix de ${price} DT.`)

    setTimeout(() => {
      navigate('/')
    }, 5000)
  }

  if (loading) {
    return <div className="text-center"><Spinner /></div>
  }

  if (!property) {
    return <Alert variant="danger">Propriété introuvable.</Alert>
  }

  return (
    <Card className="mx-auto shadow-sm border-0 reservation-card">
      <Card.Body>
        <h2 className="text-center fw-bold text-primary mb-4">Réserver la propriété avec ID: {property.id}</h2>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Form.Group className="mb-3">
            <Form.Label>Nom du locataire :</Form.Label>
            <Form.Control type="text" {...register('fullName')} />
            {errors.fullName && <small className="text-danger">{errors.fullName.message}</small>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Numéro de téléphone :</Form.Label>
            <Form.Control type="text" {...register('phone')} />
            {errors.phone && <small className="text-danger">{errors.phone.message}</small>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date de début de la location :</Form.Label>
            <Form.Control type="date" {...register('startDate')} />
            {errors.startDate && <small className="text-danger">{errors.startDate.message}</small>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date du fin de la location :</Form.Label>
            <Form.Control type="date" {...register('endDate')} />
            {errors.endDate && <small className="text-danger">{errors.endDate.message}</small>}
          </Form.Group>

          <div className="text-center">
            <Button type="submit">Valider</Button>
          </div>
        </Form>

        {totalPrice > 0 && (
          <p className="text-center fw-semibold mt-4 mb-0">Récapitulatif du prix total : {totalPrice} DT</p>
        )}

        {confirmation && (
          <Alert variant="success" className="mt-4 text-center">{confirmation}</Alert>
        )}
      </Card.Body>
    </Card>
  )
}

export default ReservationForm
