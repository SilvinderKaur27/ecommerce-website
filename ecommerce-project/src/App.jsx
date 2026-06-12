import { Routes, Route } from 'react-router'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { HomePage } from './Pages/home/HomePage'
import { CheckoutPage } from './Pages/checkout/CheckoutPage'
import { TrackingPage } from './Pages/TrackingPage'

import './App.css'
import { OrdersPage } from './Pages/orders/OrdersPage'

function App() {
  const [cart, setCart] = useState([]);

useEffect(() => {
  axios.get('/api/cart-items?expand=product')
            .then((response) => {
                setCart(response.data);
        })
}, [])

  return(
    <Routes>
      <Route index element={<HomePage cart ={ cart }/>} />
      <Route path ="checkout" element={<CheckoutPage cart={ cart } />} />
      <Route path ="orders" element={<OrdersPage cart={cart}/>} />
      <Route path="/tracking" element = {<TrackingPage />} />
      
    </Routes>
  
  )
}

export default App
