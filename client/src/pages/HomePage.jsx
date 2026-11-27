import { useEffect } from 'react'
import { useNavigate } from "react-router-dom"
import { useSelector } from 'react-redux'
import { loadServices } from '../store/service/serviceActions'




const HomePage = () => {

  const services = useSelector(storeState => storeState.serviceModule?.services)
  const isLoading = useSelector(storeState => storeState.serviceModule?.isLoading)
  const error = useSelector(storeState => storeState.serviceModule?.error)

  const navigate = useNavigate()

  useEffect(() => {
    loadServices()
  }, [])

  if (!services || isLoading) return <div>Loading...</div>

  if (error) return <div>{error}</div>

  return (
    <section className='home-page'>
      <h1>Our services</h1>
      <div className="services-grid">
        {services.map((service) => (
          <div
            key={service._id}
            className='service-card'
          >
            <h3 className='service-card-name'>{service.name}</h3>
            <p className='service-card-duration'>Duration: {service.durationMinutes} minutes</p>
            <p className='service-card-price'>{service.price}$</p>
            <button
              className="service-card-book-btn"
              onClick={() => navigate(`/book/${service._id}`)}
            >Book Now</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HomePage