"use client"

import React from "react"

import Head from "next/head"

export default function HomePage() {
  let fontSize = 16
  let isHighContrast = false

  function adjustFontSize(change) {
    fontSize += change
    fontSize = Math.max(12, Math.min(24, fontSize))
    document.body.style.fontSize = fontSize + "px"
  }

  function toggleContrast() {
    isHighContrast = !isHighContrast
    if (isHighContrast) {
      document.body.style.filter = "contrast(150%) brightness(90%)"
    } else {
      document.body.style.filter = "none"
    }
  }

  function toggleFAQ(index) {
    const faqItem = document.querySelectorAll(".faq-item")[index]
    const answer = faqItem.querySelector(".faq-answer")
    const arrow = faqItem.querySelector(".faq-arrow")

    if (answer.style.display === "block") {
      answer.style.display = "none"
      arrow.innerHTML = "&#9654;"
    } else {
      answer.style.display = "block"
      arrow.innerHTML = "&#9660;"
    }
  }

  function initSlider() {
    let currentSlide = 0
    const slides = document.querySelectorAll(".bottom-slide")
    const dots = document.querySelectorAll(".bottom-dot")

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.style.display = i === index ? "block" : "none"
      })
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index)
      })
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length
      showSlide(currentSlide)
    }

    // Auto-advance slides
    setInterval(nextSlide, 4000)

    // Dot navigation
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        currentSlide = index
        showSlide(currentSlide)
      })
    })

    showSlide(0)
  }

  React.useEffect(() => {
    initSlider()
  }, [])

  return (
    <>
      <Head>
        <title>Saarthi - Inclusive Digital Ecosystem</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f8f9fa;
        }

        header {
          background: white;
          padding: 1rem 0;
          border-bottom: 1px solid #e9ecef;
        }

        header .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .brand {
          font-size: 1.5rem;
          font-weight: bold;
          color: #333;
        }

        .nav-section {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .nav-row {
          display: flex;
          gap: 2rem;
        }

        .nav-row a {
          color: #666;
          text-decoration: none;
          font-weight: 400;
          transition: color 0.3s ease;
        }

        .nav-row a:hover {
          color: #5457e2;
        }

        .controls {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .font-controls {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .font-size-btn {
          background: none;
          border: 1px solid #ddd;
          color: #666;
          padding: 0.3rem 0.6rem;
          border-radius: 3px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .font-size-btn:hover {
          background: #f8f9fa;
          border-color: #5457e2;
        }

        .font-slider {
          width: 80px;
          height: 4px;
          background: #5457e2;
          border-radius: 2px;
          margin: 0 0.5rem;
        }

        .contrast-btn {
          background: #f8f9fa;
          border: 1px solid #ddd;
          color: #666;
          padding: 0.4rem 0.8rem;
          border-radius: 3px;
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .contrast-btn:hover {
          background: #e9ecef;
          border-color: #5457e2;
        }

        .hero {
          background: #f8f9fa;
          text-align: center;
          padding: 6rem 2rem;
          min-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-content {
          max-width: 800px;
        }

        .hero h1 {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          font-weight: 400;
          color: #5457e2;
          line-height: 1.2;
        }

        .hero p {
          font-size: 1.2rem;
          margin-bottom: 3rem;
          color: #666;
          line-height: 1.6;
        }

        .buttons {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary, .btn-secondary {
          padding: 1rem 2.5rem;
          border-radius: 5px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
        }

        .btn-primary {
          background: #5457e2;
          color: white;
          border: none;
        }

        .btn-primary:hover {
          background: #4a4fd8;
          transform: translateY(-1px);
        }

        .btn-secondary {
          background: transparent;
          color: #666;
          border: 1px solid #ddd;
        }

        .btn-secondary:hover {
          border-color: #5457e2;
          color: #5457e2;
        }

        /* Added styles for new content sections */
        .content-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 2rem;
          text-align: center;
        }

        .philosophy {
          background: white;
        }

        .philosophy h2 {
          font-size: 2.5rem;
          color: #5457e2;
          margin-bottom: 1.5rem;
        }

        .philosophy p {
          font-size: 1.2rem;
          color: #666;
          line-height: 1.8;
        }

        .features {
          background: #f8f9fa;
        }

        .features h2 {
          font-size: 2.5rem;
          color: #333;
          margin-bottom: 3rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .feature-box {
          background: white;
          padding: 2rem;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          font-size: 1.1rem;
          font-weight: 500;
          color: #333;
          transition: transform 0.3s ease;
        }

        .feature-box:hover {
          transform: translateY(-5px);
        }

        .faq-section {
          background: white;
        }

        .faq-section h2 {
          font-size: 2.5rem;
          color: #5457e2;
          margin-bottom: 3rem;
        }

        .faq-item {
          margin-bottom: 1rem;
          border: 1px solid #e9ecef;
          border-radius: 8px;
          overflow: hidden;
        }

        .faq-question {
          background: #f8f9fa;
          padding: 1.5rem;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 500;
          transition: background 0.3s ease;
        }

        .faq-question:hover {
          background: #e9ecef;
        }

        .faq-arrow {
          color: #5457e2;
          font-size: 1.2rem;
        }

        .faq-answer {
          padding: 1.5rem;
          background: white;
          display: none;
          color: #666;
          line-height: 1.6;
        }

        .bottom-slider-section {
          background: #f8f9fa;
          padding: 4rem 0;
        }

        .bottom-slider {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          height: 400px;
          overflow: hidden;
          border-radius: 12px;
        }

        .bottom-slide {
          display: none;
          width: 100%;
          height: 100%;
        }

        .bottom-slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .bottom-dots {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 2rem;
        }

        .bottom-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #ddd;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .bottom-dot.active {
          background: #5457e2;
        }

        footer {
          background: white;
          padding: 2rem 0;
          border-top: 1px solid #e9ecef;
          text-align: center;
        }

        footer .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        footer h3 {
          color: #5457e2;
          margin-bottom: 1rem;
        }

        footer a {
          color: #666;
          text-decoration: none;
          margin: 0 1rem;
          transition: color 0.3s ease;
        }

        footer a:hover {
          color: #5457e2;
        }

        @media (max-width: 768px) {
          header .container {
            flex-direction: column;
            gap: 1rem;
            padding: 0 1rem;
          }
          
          .nav-row {
            gap: 1rem;
            flex-wrap: wrap;
            justify-content: center;
          }
          
          .hero {
            padding: 4rem 1rem;
          }
          
          .hero h1 {
            font-size: 2.5rem;
          }
          
          .hero p {
            font-size: 1rem;
          }
          
          .buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .controls {
            flex-wrap: wrap;
            justify-content: center;
          }

          .content-section {
            padding: 3rem 1rem;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .bottom-slider {
            height: 250px;
            margin: 0 1rem;
          }
        }
      `}</style>

      <header>
        <div className="container">
          <div className="brand">Saarthi</div>
          <div className="nav-section">
            <div className="nav-row">
              <a href="/">Home</a>
              <a href="/about">About us</a>
              <a href="/finder">School & Therapist Finder</a>
              <a href="/resources">Resources</a>
              <a href="/community">Community</a>
            </div>
            <div className="nav-row">
              <a href="/career">Career</a>
              <a href="/contact">Contact us</a>
            </div>
          </div>
          <div className="controls">
            <div className="font-controls">
              <button className="font-size-btn" onClick={() => adjustFontSize(-1)} title="Decrease font size">
                A-
              </button>
              <div className="font-slider"></div>
              <button className="font-size-btn" onClick={() => adjustFontSize(1)} title="Increase font size">
                A+
              </button>
            </div>
            <button className="contrast-btn" onClick={() => toggleContrast()} title="Toggle high contrast">
              CONTRAST
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>An Inclusive Digital Ecosystem</h1>
            <p>Connecting and empowering individuals with special needs, their families, and the community.</p>
            <div className="buttons">
              <a href="/about" className="btn-primary">
                Learn More
              </a>
              <a href="/join" className="btn-secondary">
                Join Us
              </a>
            </div>
          </div>
        </section>

        <section className="philosophy content-section">
          <h2>Our Philosophy</h2>
          <p>
            Inclusion is not charity—it is equity. Every individual deserves access to tools and community that empower
            them to live fulfilling lives.
          </p>
        </section>

        <section className="features content-section">
          <h2>What Sets Us Apart</h2>
          <div className="features-grid">
            <div className="feature-box">Age-Inclusive Design</div>
            <div className="feature-box">Cross-Disability Focus</div>
            <div className="feature-box">Local Resource Mapping</div>
            <div className="feature-box">Accessible by Design</div>
            <div className="feature-box">Community First</div>
            <div className="feature-box">Multi-Language Support</div>
          </div>
        </section>

        <section className="faq-section content-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(0)}>
              <span>What is Saarthi?</span>
              <span className="faq-arrow">&#9654;</span>
            </div>
            <div className="faq-answer">
              Saarthi is an inclusive digital ecosystem designed to empower individuals with special needs, their
              families, and communities by providing accessible resources and support.
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(1)}>
              <span>Who can join Saarthi?</span>
              <span className="faq-arrow">&#9654;</span>
            </div>
            <div className="faq-answer">
              Anyone—individuals, families, caregivers, professionals, volunteers, and organizations passionate about
              inclusion and accessibility can join Saarthi.
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(2)}>
              <span>Is Saarthi free to use?</span>
              <span className="faq-arrow">&#9654;</span>
            </div>
            <div className="faq-answer">
              Yes, Saarthi offers free access to its basic resources and community hub. Some specialized features or
              programs may require registration or nominal fees.
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(3)}>
              <span>What kind of resources can I find?</span>
              <span className="faq-arrow">&#9654;</span>
            </div>
            <div className="faq-answer">
              You can find age-inclusive resources, local support mapping, accessible guides, forums for community
              discussion, and much more tailored to cross-disability needs.
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(4)}>
              <span>How do I participate in the Forum?</span>
              <span className="faq-arrow">&#9654;</span>
            </div>
            <div className="faq-answer">
              You can access the Forum from the main navigation bar. Simply sign up with your email and start
              contributing, asking questions, or sharing your story.
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(5)}>
              <span>How can Saarthi help my organization or school?</span>
              <span className="faq-arrow">&#9654;</span>
            </div>
            <div className="faq-answer">
              Saarthi supports organizations and educators with accessibility tools, multi-language resources,
              networking, and guidance for inclusion best practices.
            </div>
          </div>
        </section>

      </main>

      <footer>
        <div className="container">
          <h3>Organisation</h3>
          <div>
            <a href="/about">About Saarthi</a>
            <a href="/contact">Contact Saarthi</a>
          </div>
        </div>
      </footer>
    </>
  )
}
