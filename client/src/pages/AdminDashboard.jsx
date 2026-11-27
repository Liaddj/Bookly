import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { loadAllAppointments } from '../store/appointment/appointmentActions'
import CreateService from '../cmps/CreateService'

const AdminDashboard = () => {
  const error = useSelector(storeState => storeState.appointmentModule?.error)
  const isLoading = useSelector(storeState => storeState.appointmentModule?.isLoading)
  const success = useSelector(storeState => storeState.appointmentModule?.success)
  const appointments = useSelector(storeState => storeState.appointmentModule?.appointments)


  useEffect(() => {
    loadAllAppointments()
  }, [])
  if (isLoading) return <div>Loading...</div>

  return (
    <section className='my-appointments'>
      {appointments.length === 0 && !error &&
        <p>No appointments found</p>
      }
      <CreateService />
      {appointments.map((app) => (
        <div
          key={app._id}
          className="appointment-card">
          <h3>{app.service?.name || 'Unknown service'}</h3>
          <p>{app.customer?.email || 'Unknown customer'}</p>
          <p>{new Date(app.startAt).toLocaleString('he-IL')}</p>
          <p>{app.service?.price ?? 'N/A'}</p>
          <p>{app.status}</p>
          <p>Duration: {app.service?.durationMinutes ?? 'N/A'} minutes</p>
        </div>
      ))}
      {error && <p>{error}</p>}
      {success && <p>{success}</p>}
    </section>
  )
}

export default AdminDashboard