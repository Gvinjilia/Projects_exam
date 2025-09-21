import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import BookingContextProvider from './context/BookingContext.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      {/* <BookingContextProvider> */}
        <App />
      {/* </BookingContextProvider> */}
    </BrowserRouter>
)