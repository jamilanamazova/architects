import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Navbar from './components/navbar/index.jsx'
import Headers from './components/headers/index.jsx'
import Projects from './components/projects/index.jsx'
import About from './components/about/index.jsx'
import Contact from './components/contact/index.jsx'
import Image from './components/image/index.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <Navbar />
    <App />
    <Headers />
    <Projects />
    <About />
    <Contact />
    <Image />
  </>
  
)
