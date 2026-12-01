import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Navigation from '@components/Navigation'
import Footer from '@components/Footer'
import RegisterNew from '@/pages/Register'
import MyNames from '@pages/MyNames'
import NameProfile from '@pages/NameProfile'
import './App.css'
import 'react-toastify/dist/ReactToastify.css'
import '@components/Toast.css'
import "@thenamespace/ens-components/index.css";
import "./ens-components.css";

function App() {
  return (
    <Router>
      <div className="bg-taupe-100 app-container">
        <Navigation />
        <div className="app-content">
          <Routes>
            <Route path="/" element={<RegisterNew />} />
            <Route path="/my-names" element={<MyNames />} />
            <Route path="/name/:name" element={<NameProfile />} />
          </Routes>
        </div>
        <Footer />
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          aria-label="Notification messages"
        />
      </div>
    </Router>
  )
}

export default App
