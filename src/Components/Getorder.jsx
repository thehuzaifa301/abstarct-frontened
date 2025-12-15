import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Getorder = ({ login }) => {
  const [getorders, setGetorders] = useState([])
  const navigate = useNavigate()

  // Redirect if not logged in
 
  if (login === false) {
    navigate('/login')
  }
  
  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          'https://abstarct-backened.vercel.app/api/getallorder'
        )
        setGetorders(response.data.data)
      } catch (error) {
        console.error('Error fetching orders:', error)
      }
    }
    fetchOrders()
  }, [])

  const revorder = [...getorders].reverse()

  if (getorders.length === 0) {
    return <h1 className="text-center text-blue-400 text-3xl font-bold mt-20">Loading...</h1>
  }

  return (
    <>
    <div className='min-h-screen'>

      {revorder.map((order) => (
        <div key={order._id} className="bg-white m-4 p-4">
          <p>
            {new Date(order.createdAt).toLocaleString('en-PK', {
              timeZone: 'Asia/Karachi',
              dateStyle: 'medium',
              timeStyle: 'medium',
            })}
          </p>
          <h3>Name: {order.name}</h3>
          <h3>Email: {order.email}</h3>
          <h3>Description: {order.message}</h3>
        </div>
      ))}
      </div>
    </>
  )
}

export default Getorder
