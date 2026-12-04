import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import WorkProcess from './components/WorkProcess.jsx';
import Portfolio from './components/Portfolio.jsx';
import CallToAction from './components/CallToAction.jsx';
import Blog from './components/Blog.jsx';
import Services from './components/Services.jsx';
import Clients from './components/Clients.jsx';
import Testimonial from './components/Testimonial.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="page">
      {/* Soft blurred colour blobs behind the page, exported from Figma */}
      <div className="page__bg" aria-hidden="true">
        <img className="page__bg-main" src="./assets/bg.webp" alt="" decoding="async" />
        <img className="page__bg-blob page__bg-blob--left" src="./assets/ellipse-5.webp" alt="" decoding="async" />
        <img className="page__bg-blob page__bg-blob--right" src="./assets/ellipse-4.webp" alt="" decoding="async" />
      </div>

      <Header />
      <main>
        <Hero />
        <About />
        <WorkProcess />
        <Portfolio />
        <CallToAction />
        <Blog />
        <Services />
        <Clients />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
