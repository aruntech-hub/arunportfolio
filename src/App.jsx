import React, { useState, useEffect } from 'react'

export default function App() {
  // Theme state
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  // Navigation / Scroll spy active section state
  const [activeSection, setActiveSection] = useState('hero')

  // Form states
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [formErrors, setFormErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // null | 'success' | 'error'

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  // IntersectionObserver for element reveals and scrollspy
  useEffect(() => {
    // Reveal Observer
    const revealElements = document.querySelectorAll('.reveal')
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -5% 0px',
      }
    )
    revealElements.forEach((el) => revealObserver.observe(el))

    // Scrollspy Observer
    const sections = ['hero', 'about', 'skills', 'projects', 'contact']
    const observedElements = sections.map(id => document.getElementById(id)).filter(Boolean)
    
    const scrollspyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-30% 0px -50% 0px', // Trigger when section occupies middle/upper screen
        threshold: 0
      }
    )

    observedElements.forEach(el => scrollspyObserver.observe(el))

    return () => {
      revealObserver.disconnect()
      scrollspyObserver.disconnect()
    }
  }, [])

  // Form Validation
  const validateForm = () => {
    const errors = {}
    if (!formData.name.trim()) {
      errors.name = 'Name is required'
    }
    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address'
    }
    if (!formData.message.trim()) {
      errors.message = 'Message is required'
    }
    return errors
  }

  // Handle Form Change
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault()
    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      setSubmitStatus('error')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus(null)

    // Simulate API request submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setFormErrors({})
    }, 1000)
  }

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  // Data configs

  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS']
    },
    {
      title: 'Tools & Workflow',
      skills: ['Vite', 'Git & GitHub', 'NPM', 'REST APIs']
    }
  ]

  const projects = [
    {
      id: 1,
      title: 'Analytics Dashboard',
      description: 'A clean reporting interface with chart-heavy data views, cards, and responsive interactions.',
      imageClass: 'project-image-one',
      demoUrl: '#contact'
    },
    {
      id: 2,
      title: 'YouTube Clone',
      description: 'A modern YouTube-inspired video streaming platform featuring video browsing, search functionality',
      imageClass: 'project-image-two',
      demoUrl: 'https://your-youtube-clone-demo.vercel.app'
    },
    {
      id: 3,
      title: 'Product Landing',
      description: 'A conversion-focused landing page with mobile-first layout choices and strong hierarchy.',
      imageClass: 'project-image-three',
      demoUrl: '#contact'
    }
  ]

  const contactLinks = [
    {
      label: 'Email',
      value: 'hello@arun.dev',
      url: 'mailto:hello@arun.dev'
    },
    {
      label: 'LinkedIn',
      value: 'Connect professionally',
      url: 'https://www.linkedin.com',
      external: true
    },
    {
      label: 'GitHub',
      value: 'See recent code',
      url: 'https://github.com',
      external: true
    }
  ]

  return (
    <div>
      {/* Decorative Orbs */}
      <div className="bg-orb bg-orb-one"></div>
      <div className="bg-orb bg-orb-two"></div>

      {/* Navigation Header */}
      <header className="site-header glass-card">
        <a className="brand" href="#hero">Arun</a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a>
          <a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a>
          <a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a>
          <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
          
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn" 
            aria-label="Toggle Light/Dark Theme"
            title="Toggle Light/Dark Theme"
          >
            {theme === 'light' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            )}
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <main id="hero">
        <section className="hero section">
          <p className="eyebrow reveal">Frontend Developer</p>
          <h1 className="reveal">Arun</h1>
          <p className="name reveal">Crafting polished interfaces with clean motion and strong fundamentals.</p>
          <p className="lead reveal">
            I build responsive, accessible, and visually sharp web experiences focused on clarity,
            performance, and modern UI details.
          </p>
          <div className="cta-group reveal">
            <a className="button button-primary" href="#projects">View Projects</a>
            <a className="button button-secondary" href="#contact">Get In Touch</a>
          </div>


        </section>

        {/* About Section */}
        <section id="about" className="section">
          <div className="section-heading reveal">
            <p className="section-label">About</p>
            <h2>Solving complex problems through data-driven engineering.</h2>
          </div>

          <div className="about-grid reveal">
            <article className="about-card glass-card about-card-accent">
              <p>
                Hi, I'm Arun, a B.Tech Computer Science student specializing in Artificial Intelligence and Data Science. I am passionate about data-driven problem solving, machine learning, and software development.
              </p>
            </article>

            <article className="about-card glass-card">
              <p>
                I continuously enhance my skills in AI, Data Science, Python, JavaScript, React.js, and Data Structures & Algorithms through hands-on projects and continuous learning.
              </p>
            </article>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <div className="section-heading reveal">
            <p className="section-label">Capabilities</p>
            <h2>Skills and technologies I use to bring designs to life.</h2>
          </div>

          <div className="skills-grid reveal">
            {skillCategories.map((category, idx) => (
              <div key={idx} className="skills-category-card glass-card">
                <h3>{category.title}</h3>
                <div className="pill-grid">
                  {category.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="skill-pill">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <div className="section-heading reveal">
            <p className="section-label">Selected Work</p>
            <h2>Projects with strong visuals and practical outcomes.</h2>
          </div>

          <div className="projects-grid reveal">
            {projects.map((project) => (
              <article key={project.id} className="project-card glass-card">
                <div className={`project-image ${project.imageClass}`}>
                  <span>{project.title}</span>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-actions">
                    <a className="button button-secondary button-small" href={project.demoUrl}>Live Demo</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <div className="section-heading reveal">
            <p className="section-label">Contact</p>
            <h2>Let's build something clean and memorable.</h2>
          </div>

          <div className="contact-grid reveal">
            <div className="contact-links glass-card">
              {contactLinks.map((link, idx) => (
                <a 
                  key={idx} 
                  href={link.url} 
                  target={link.external ? "_blank" : undefined} 
                  rel={link.external ? "noreferrer" : undefined}
                >
                  <strong>{link.label}</strong>
                  <span>{link.value}</span>
                </a>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="contact-form glass-card" noValidate>
              <div className={`field-group ${formErrors.name ? 'error' : ''}`}>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
                {formErrors.name && <span className="error-message">{formErrors.name}</span>}
              </div>
              
              <div className={`field-group ${formErrors.email ? 'error' : ''}`}>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                {formErrors.email && <span className="error-message">{formErrors.email}</span>}
              </div>
              
              <div className={`field-group ${formErrors.message ? 'error' : ''}`}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project"
                  value={formData.message}
                  onChange={handleInputChange}
                />
                {formErrors.message && <span className="error-message">{formErrors.message}</span>}
              </div>

              <button className="button button-primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {submitStatus === 'success' && (
                <p className="form-note success">
                  Thanks for reaching out! This portfolio form is fully functional and ready for backend integration.
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="form-note error">
                  Please correct the errors in the form before submitting.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Footer Area */}
      <footer className="footer">
        <p>Designed and built by Arun.</p>
      </footer>
    </div>
  )
}
