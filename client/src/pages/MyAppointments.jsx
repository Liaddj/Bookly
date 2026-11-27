import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { cancelAppointment, loadMyAppointments } from '../store/appointment/appointmentActions'

const MyAppointments = () => {

  const error = useSelector(storeState => storeState.appointmentModule?.error)
  const isLoading = useSelector(storeState => storeState.appointmentModule?.isLoading)
  const success = useSelector(storeState => storeState.appointmentModule?.success)
  const appointments = useSelector(storeState => storeState.appointmentModule?.appointments)

  useEffect(() => {
    loadMyAppointments()
  }, [])

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel?')) return
    await cancelAppointment(id)

  }


  if (isLoading) return <div>Loading...</div>

  return (
    <section className='my-appointments'>
      {appointments.length === 0 && !error &&
        <p>No appointments found</p>
      }
      {appointments.map((app) => (
        <div
          key={app._id}
          className="appointment-card">
          <h3>{app.service?.name || 'Unknown service'}</h3>
          <p>{new Date(app.startAt).toLocaleString('he-IL')}</p>
          <p>{app.status}</p>
          <p>Duration: {app.service?.durationMinutes ?? 'N/A'} minutes</p>
          {app.status === 'scheduled' &&
            <button onClick={() => handleCancel(app._id)}>Cancel</button>}
        </div>
      ))}
      {error && <p>{error}</p>}
      {success && <p>{success}</p>}
    </section>
  )
}

export default MyAppointments