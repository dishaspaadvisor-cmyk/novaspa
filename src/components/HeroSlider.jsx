
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import '../style/HeroSlider.css'

const slides = [
  {
    title: 'New Staff Available',
    subtitle: 'Experience the luxury of complete relaxation.',
    image:
      '/Image/Hero/1.png',
    button: 'EXPLORE SERVICES',
  },
  {
    title: 'Best Spa in Malad',
    subtitle: 'Refresh your senses with our premium spa treatments.',
    image:
      '/Image/Hero/2.png',
    button: 'VIEW TREATMENTS',
  },
  {
    title: 'No 1 Spa in Malad',
    subtitle: 'Take a break from life and enjoy peaceful moments.',
    image:
      '/Image/Hero/3.png',
    button: 'BOOK YOUR SESSION',
  },
]

export default function HeroSlider() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const previousSlide = () => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length)
  }

  return (
    <section className="hero-slider">

      {/* Desktop Image Slides */}
      <div className="desktop-hero">
        {slides.map((slide, index) => (
          <div
            className={`hero-slide ${active === index ? 'active' : ''}`}
            key={slide.title}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="hero-overlay">
              <div className="hero-content">
                <span className="hero-label">WELCOME TO LUXURY SPA</span>

                <h1>{slide.title}</h1>

                <p>{slide.subtitle}</p>

                <a href="/services" className="hero-btn">
                  {slide.button}
                </a>
              </div>
            </div>
          </div>
        ))}

        <button
          className="hero-arrow hero-prev"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft />
        </button>

        <button
          className="hero-arrow hero-next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Mobile Video Hero */}
      <div className="mobile-hero">
        <video
          className="mobile-hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster={slides[0].image}
        >
          <source src="/Image/Hero/1.mp4" type="video/mp4" />
        </video>

        <div className="mobile-hero-overlay">
          <span className="hero-label">WELCOME TO LUXURY SPA</span>

          <h1 key={active} className="mobile-hero-title">
            {slides[active].title}
          </h1>

          <p>{slides[active].subtitle}</p>

          <a href="/services" className="hero-btn">
            {slides[active].button}
          </a>

          <div className="hero-dots">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                className={active === index ? 'active' : ''}
                onClick={() => setActive(index)}
                aria-label={`Show slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Slider Dots */}
      <div className="desktop-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            className={active === index ? 'active' : ''}
            onClick={() => setActive(index)}
            aria-label={`Show slide ${index + 1}`}
          />
        ))}
      </div>

    </section>
  )
}
