import { useState, useEffect } from 'react'
import platillos from './platillos'
import ReservarModal from './ReservarModal'
import QRCode from './QRCode.jsx'
import './App.css'

const UBICACION_MAPS_URL = 'https://maps.google.com/?q=19.627556,-99.220222'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [carrito, setCarrito] = useState([])
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [reservaOpen, setReservaOpen] = useState(false);

  // Filtra los platillos conforme el usuario escribe
  const platillosFiltrados = platillos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  )

  // Agregar platillo al carrito
  const agregarAlCarrito = (plato) => {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === plato.id)
      if (existe) {
        return prev.map((item) =>
          item.id === plato.id ? { ...item, cantidad: item.cantidad + 1 } : item
        )
      }
      return [...prev, { ...plato, cantidad: 1 }]
    })
    setCarritoAbierto(true)
  }

  // Quitar una unidad del carrito
  const quitarDelCarrito = (id) => {
    setCarrito((prev) => {
      const item = prev.find((i) => i.id === id)
      if (item && item.cantidad > 1) {
        return prev.map((i) =>
          i.id === id ? { ...i, cantidad: i.cantidad - 1 } : i
        )
      }
      return prev.filter((i) => i.id !== id)
    })
  }

  // Eliminar platillo completo del carrito
  const eliminarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((i) => i.id !== id))
  }

  // Vaciar carrito
  const vaciarCarrito = () => setCarrito([])

  // Calcular total — extrae el número del string "$89", "$125", etc.
  const total = carrito.reduce((sum, item) => {
    const precioNum = parseFloat(item.precio.replace('$', ''))
    return sum + precioNum * item.cantidad
  }, 0)

  // Cantidad total de items
  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Cerrar menú móvil al cambiar tamaño de pantalla a desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && menuOpen) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [menuOpen])

  // Evitar scroll en el fondo cuando un modal o panel lateral está abierto
  useEffect(() => {
    if (menuOpen || carritoAbierto || reservaOpen) {
      document.body.classList.add('no-scroll')
    } else {
      document.body.classList.remove('no-scroll')
    }
    return () => document.body.classList.remove('no-scroll')
  }, [menuOpen, carritoAbierto, reservaOpen])

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <a href="#" className="navbar-logo">
            Chilaque<span>ría</span>
          </a>

          {/* Overlay para cerrar menú móvil al tocar afuera */}
          {menuOpen && (
            <div
              className="nav-overlay"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
          )}

          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#inicio" onClick={() => setMenuOpen(false)}>Inicio</a>
            <a href="#menu" onClick={() => setMenuOpen(false)}>Menú</a>
            <a href="#nosotros" onClick={() => setMenuOpen(false)}>Nosotros</a>
            <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
            <a
              href="#contacto"
              className="nav-cta"
              onClick={(e) => {
                e.preventDefault()
                setMenuOpen(false)
                setReservaOpen(true)
              }}
            >
              Reservar
            </a>
          </div>

          <div className="navbar-actions">
            {/* Botón carrito en navbar */}
            <button
              className="navbar-cart"
              onClick={() => {
                setCarritoAbierto(!carritoAbierto)
                setMenuOpen(false)
              }}
              aria-label="Ver selección"
            >
              🛒
              {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
            </button>

            <button
              className={`menu-toggle ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="hero" id="inicio">
        <div className="hero-content">
          <div className="hero-badge">🌶️ Sabor Auténtico Mexicano</div>
          <h1>
            Los Mejores<br />
            <span>Chilaquiles</span><br />
            del estado
          </h1>
          <p>
            Descubre el auténtico sabor de México en cada bocado. Recetas
            tradicionales preparadas con ingredientes frescos y mucho amor.
          </p>
          <div className="hero-buttons">
            <a href="#menu" className="btn-primary">
              🍽️ Ver Menú
            </a>
            <a href="#contacto" className="btn-secondary">
              📍 Visítanos
            </a>
          </div>
        </div>

        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* ===== MENÚ / ESPECIALIDADES ===== */}
      <section className="menu-section" id="menu">
        <div className="container">
          <div className="accent-line"></div>
          <h2 className="section-title">Nuestros platillos</h2>
          <p className="section-subtitle">
            Cada platillo está preparado con recetas tradicionales y los
            ingredientes más frescos.
          </p>

          {/* Barra de búsqueda */}
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Buscar platillo..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            {busqueda && (
              <button
                className="search-clear"
                onClick={() => setBusqueda('')}
                aria-label="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>

          <div className="menu-grid">
            {platillosFiltrados.length > 0 ? (
              platillosFiltrados.map((plato) => (
                <div className="menu-card" key={plato.id}>
                <div
  className="menu-card-img"
  style={{
    background: plato.imagenes
      ? `url(${plato.imagenes}) center/cover no-repeat, ${plato.gradient}`
      : plato.gradient,
  }}
>
  {!plato.imagenes && plato.emoji}
                    <span className="menu-card-badge">{plato.badge}</span>
                  </div>
                  <div className="menu-card-body">
                    <h3>{plato.nombre}</h3>
                    <p>{plato.descripcion}</p>
                    <div className="menu-card-footer">
                      <span className="menu-card-price">{plato.precio}</span>
                      <button
                        className="menu-card-btn"
                        onClick={() => agregarAlCarrito(plato)}
                      >
                        🛒 Comprar
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="menu-no-results">
                <span className="menu-no-results-icon">🔍</span>
                <p>No encontramos "<strong>{busqueda}</strong>"</p>
                <span>Intenta con otro nombre</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== SOBRE NOSOTROS ===== */}
      <section className="about-section" id="nosotros">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <div className="about-image-main">🍳</div>
              <div className="about-image-accent">
                <span>+10 Años de Sabor</span>
              </div>
            </div>

            <div className="about-text">
              <div className="accent-line" style={{ margin: '0 0 20px' }}></div>
              <h2>
                Una Tradición<br />
                de <span>Sabor</span>
              </h2>
              <p>
                En Chilaquería, cada platillo cuenta una historia de tradición
                familiar. Nuestras recetas han pasado de generación en
                generación, conservando el auténtico sabor mexicano.
              </p>
              <p>
                Utilizamos ingredientes frescos y de la más alta calidad,
                salsas preparadas diariamente para
                ofrecerte una experiencia única.
              </p>

              <div className="about-features">
                <div className="about-feature">
                  <div className="about-feature-icon">🌽</div>
                  <span>Ingredientes Frescos</span>
                </div>
                <div className="about-feature">
                  <div className="about-feature-icon">👨‍🍳</div>
                  <span>Chefs Expertos</span>
                </div>
                <div className="about-feature">
                  <div className="about-feature-icon">🔥</div>
                  <span>Recetas Originales</span>
                </div>
                <div className="about-feature">
                  <div className="about-feature-icon">❤️</div>
                  <span>Hecho con Amor</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACTO ===== */}
      <section className="contact-section" id="contacto">
        <div className="container">
          <div className="accent-line"></div>
          <h2 className="section-title">Contáctanos</h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.5)' }}>
            ¿Tienes alguna pregunta o quieres hacer una reservación?
            ¡Escríbenos!
          </p>

          <div className="contact-grid">
            <div className="contact-info">
              <a
                href={UBICACION_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item contact-item-interactive"
                title="Ver ubicación en Google Maps"
              >
                <div className="contact-item-icon">📍</div>
                <div>
                  <h4>Ubicación</h4>
                  <p>19°37'39.2"N 99°13'12.8"W</p>
                  <span className="contact-item-link-text">Ver en Google Maps ↗</span>
                </div>
              </a>

              <a
                href="tel:5630287112"
                className="contact-item contact-item-interactive"
                title="Llamar a la Chilaquería"
              >
                <div className="contact-item-icon">📞</div>
                <div>
                  <h4>Teléfono</h4>
                  <p>5630287112</p>
                  <span className="contact-item-link-text">Llamar ahora ↗</span>
                </div>
              </a>

              <div className="contact-item">
                <div className="contact-item-icon">🕐</div>
                <div>
                  <h4>Horario</h4>
                  <p>6:00 am - 4:00 pm</p>
                </div>
              </div>
            </div>

            {/* Código QR de Ubicación */}
            <div className="contact-qr-card">
              <span className="qr-badge">📍 Escanea con tu celular</span>
              <h3 className="qr-title">Ubicación Chilaquería</h3>
              <p className="qr-subtitle">
                Apunta con la cámara de tu teléfono para abrir la ruta directamente en tu aplicación de mapas.
              </p>

              <a
                href={UBICACION_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="qr-code-wrapper"
                title="Clic para abrir en Google Maps"
              >
                <QRCode text={UBICACION_MAPS_URL} size={180} />
                <span className="qr-click-hint">Toca aquí para abrir en Maps</span>
              </a>

              <a
                href={UBICACION_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-mapa"
              >
                🗺️ Abrir en Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              Chilaque<span>ría</span>
            </div>
            <p className="footer-copy">
              © 2024 Chilaquería. Todos los derechos reservados.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="TikTok">🎵</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ===== PANEL DE SELECCIÓN (CARRITO) ===== */}
      {carritoAbierto && (
        <div className="cart-overlay" onClick={() => setCarritoAbierto(false)} />
      )}
      <div className={`cart-panel ${carritoAbierto ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>🛒 Tu Selección</h3>
          <button
            className="cart-close"
            onClick={() => setCarritoAbierto(false)}
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>

        {/* Alerta informativa */}
        <div className="cart-alert">
          <span className="cart-alert-icon">⚠️</span>
          <p>
            <strong>Advertencia</strong> Esto es solo un estimado de cuanto
            puede ser el precio que vas a pagar ya que no se puede pagar por la pagina 
            todo es fisico y directamente en la Chilaqueria gracias por su comprencion
          </p>
        </div>

        {carrito.length === 0 ? (
          <div className="cart-empty">
            <span>🍽️</span>
            <p>No has seleccionado platillos</p>
            <span className="cart-empty-hint">
              Presiona "Comprar" en algún platillo del menú
            </span>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {carrito.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-emoji">{item.emoji}</div>
                  <div className="cart-item-info">
                    <span className="cart-item-name">{item.nombre}</span>
                    <span className="cart-item-price">
                      {item.precio} × {item.cantidad}
                    </span>
                  </div>
                  <div className="cart-item-actions">
                    <button
                      className="cart-qty-btn"
                      onClick={() => quitarDelCarrito(item.id)}
                      aria-label="Quitar uno"
                    >
                      −
                    </button>
                    <span className="cart-qty">{item.cantidad}</span>
                    <button
                      className="cart-qty-btn"
                      onClick={() => agregarAlCarrito(item)}
                      aria-label="Agregar uno"
                    >
                      +
                    </button>
                    <button
                      className="cart-remove-btn"
                      onClick={() => eliminarDelCarrito(item.id)}
                      aria-label="Eliminar"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total estimado:</span>
                <span className="cart-total-price">${total.toFixed(0)}</span>
              </div>
              <button className="cart-clear-btn" onClick={vaciarCarrito}>
                Vaciar selección
              </button>
            </div>
          </>
        )}
      </div>
      <ReservarModal open={reservaOpen} onClose={() => setReservaOpen(false)} />
    </>
  )
}

export default App
