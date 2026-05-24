import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Savings from '../pages/Savings'
import Loans from '../pages/Loans'
import LandProjects from '../pages/LandProjects'


function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/savings" element={<Savings />} />
      <Route path="/loans" element={<Loans />} />
      <Route path="/landprojects" element={<LandProjects />} />


    </Routes>
  )
}

export default AppRoutes