import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import UserPages from './pages/User'
import Detailpage from './pages/Detailpage'


function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      
      <nav>
        <div className="nav-container">
        <ul>
          <Link to="/" className="nav logo">
          MyWebsite
          </Link>
        </ul>
        <ul>
          <Link to="/about" className="nav-item">
          สวัสดีค่ะ
          </Link>
        </ul>
        <ul>
          <Link to="/user" className="nav-item">
          User
          </Link> 
        </ul>
        </div>
      </nav>

      <Routes>
        {/* <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/about" element={<h1>About Page</h1>} />
        <Route path="/contact" element={<h1>Contact Page</h1>} /> */}
        <Route path="/user" element={<UserPages />} />
        <Route path="/user/:id" element={<Detailpage/>} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
