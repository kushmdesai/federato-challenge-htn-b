import Home from "./components/home"
import Underwrite from "./components/underwrite"
import { BrowserRouter as Router, Routes, Route} from "react-router-dom"
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/underwrite" element={<Underwrite />}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
