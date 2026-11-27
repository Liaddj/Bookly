import { useState } from 'react'
import { useSelector } from 'react-redux'
import { createService } from '../store/service/serviceActions'



const CreateService = () => {

    const isLoading = useSelector(storeState => storeState.serviceModule?.isLoading)
    const error = useSelector(storeState => storeState.serviceModule?.error)
    const success = useSelector(storeState => storeState.serviceModule?.success)

    const [data, setData] = useState({
        name: '',
        durationMinutes: 30,
        price: '',

    })

    const handleChange = (ev) => {
        const { name, value } = ev.target

        setData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (ev) => {
        ev.preventDefault()

        const isCreated = await createService({
            ...data,
            price: Number(data.price)
        })
        if (isCreated) setData({
            name: '',
            durationMinutes: 30,
            price: '',

        })
    }


    return (
        <section>
            <h1>Created Service</h1>
            <form
                onSubmit={handleSubmit}
                className='create-service-form'>
                <input required type="text" name="name" onChange={handleChange} value={data.name} placeholder='name' />
                <input  required min={0} step={0.01} type="number" name="price" onChange={handleChange} value={data.price} placeholder='price' />
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Loading...' : 'Create'}
                </button>
            </form>
            {error && <p>{error}</p>}
            {success && <p>{success}</p>}
        </section>
    )
}

export default CreateService