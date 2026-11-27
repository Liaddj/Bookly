import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createAppointment } from '../store/appointment/appointmentActions'
import { useSelector } from 'react-redux'

const BookAppointment = () => {

  const error = useSelector(storeState => storeState.appointmentModule?.error)
  const success = useSelector(storeState => storeState.appointmentModule?.success)
  const isLoading = useSelector(storeState => storeState.appointmentModule?.isLoading)

  const [bookDetails, setBookDetails] = useState({ date: '', time: '' })

  const { serviceId } = useParams()
  const navigate = useNavigate()

  const handleChange = (ev) => {
    const { name, value } = ev.target

    setBookDetails(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()

    const data = {
      serviceId,
      startAt: new Date(
        `${bookDetails.date}T${bookDetails.time}`
      ).toISOString()
    }
    const isBooked = await createAppointment(data)
    if (isBooked) navigate('/appointments')
  }

  return (
    <section className="book-appointment">
      <h1>Book Appointment</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="date"
          name="date"
          required
          onChange={handleChange}
          value={bookDetails.date} />
        <input
          type="time"
          name="time"
          step={1800}
          required
          onChange={handleChange}
          value={bookDetails.time} />
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Booking...' : 'Book Appointment'}
        </button>
      </form>
      {error && <p>{error}</p>}
      {success && <p>{success}</p>}
    </section>
  )
}

export default BookAppointment




