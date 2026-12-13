import { useState } from 'react'
import Header from './components/Header.jsx'
import Nav from './components/Nav.jsx'
import Projects from './sections/Projects.jsx'
import CV from './sections/CV.jsx'
import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'
import TopBar from './components/TopBar.jsx'
import Footer from './components/Footer.jsx'

// Each nav button maps to one section component.
// To add a section: create it in /sections and add a line here.
const SECTIONS = [
  { id: 'projects', label: 'Projects', Component: Projects },
  { id: 'cv', label: 'CV', Component: CV },
  { id: 'about', label: 'About', Component: About },
  { id: 'contact', label: 'Contact', Component: Contact },
]

export default function App() {
  const [active, setActive] = useState('projects')
  const { Component } = SECTIONS.find((s) => s.id === active)

  return (
    <main className="page">
      <TopBar />
      <Header />
      <Nav sections={SECTIONS} active={active} onSelect={setActive} />
      <section
        id={`panel-${active}`}
        role="tabpanel"
        aria-labelledby={`tab-${active}`}
        className="panel"
      >
        <Component />
      </section>
      <Footer/>
    </main>
    
  )
}
