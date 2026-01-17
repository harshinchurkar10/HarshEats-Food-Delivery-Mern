import React, { useContext, useState, useEffect } from 'react'
import './OrderHistory.css'
import { StoreContext } from '../../components/context/StoreContext'
import axios from 'axios'

const OrderHistory = () => {
  const { token } = useContext(StoreContext)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true)
        const response = await axios.get('http://localhost:4000/api/orders/my', {
          headers: { token }
        })
        
        if (response.data.success) {
          setOrders(response.data.data)
          setError(null)
        } else {
          setError('Failed to fetch orders')
        }
      } catch (err) {
        console.log(err)
        setError('Error fetching orders. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchOrders()
    } else {
      setError('Please login to view your orders')
      setLoading(false)
    }
  }, [token])

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'Food Processing':
        return '#ff9800'
      case 'Out for Delivery':
        return '#2196f3'
      case 'Delivered':
        return '#4caf50'
      case 'Cancelled':
        return '#f44336'
      default:
        return '#666'
    }
  }

  if (loading) {
    return <div className='order-history'><p>Loading your orders...</p></div>
  }

  return (
    <div className='order-history'>
      <div className='order-history-container'>
        <h2>My Orders</h2>
        
        {error ? (
          <div className='error-message'>{error}</div>
        ) : orders.length === 0 ? (
          <div className='no-orders'>
            <p>No orders yet</p>
            <p>Start ordering from HarshEats today!</p>
          </div>
        ) : (
          <div className='orders-list'>
            {orders.map((order, index) => (
              <div key={index} className='order-card'>
                <div className='order-header'>
                  <div className='order-info'>
                    <h3>Order #{order._id.slice(-6)}</h3>
                    <p className='order-date'>{formatDate(order.date)}</p>
                  </div>
                  <div className='order-status' style={{ color: getStatusColor(order.status) }}>
                    {order.status}
                  </div>
                </div>
                
                <div className='order-items'>
                  <h4>Items:</h4>
                  <ul>
                    {order.items.map((item, i) => (
                      <li key={i}>
                        <span>{item.name} x {item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className='order-footer'>
                  <div className='order-amount'>
                    <strong>Total Amount:</strong>
                    <span className='amount'>${order.amount.toFixed(2)}</span>
                  </div>
                  <div className='order-payment'>
                    <span className={order.payment ? 'paid' : 'unpaid'}>
                      {order.payment ? '✓ Paid' : '○ Pending'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderHistory
