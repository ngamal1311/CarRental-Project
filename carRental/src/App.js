import './App.css';
import MainLayout from './components/Layout/mainLayout';
import { Routes, Route } from 'react-router-dom';
import Home from './components/home';
import VechilesPage from './components/VeciclesPage';
import CarDetails from './components/CarDetails';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="" element={<Home />} />
        <Route path="vehicles" element={<VechilesPage />} />
        <Route path='/vehicles/:id' element={<CarDetails/>} />
        <Route path='about' element={<About />} />
        <Route path='contact' element={<Contact />} />
      </Route>
    </Routes>
  )
}

export default App;
