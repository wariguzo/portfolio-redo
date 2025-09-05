import { useEffect, useRef, useState } from "react";

// Images
import profilePic from "./Photos/d947f19c-66ff-4dcd-b91f-ecb9e4ead254 (1).webp";
import cssIcon from "./Photos/css-3 (1).png";
import htmlIcon from "./Photos/html (1).png";
import jsIcon from "./Photos/java-script (2).png";
import nodeIcon from "./Photos/nodejs.png";
import reactIcon from "./Photos/science.png";

export default function App() {
  const [greeting, setGreeting] = useState(""); // NEW
  const [title, setTitle] = useState("");
  const [flipped, setFlipped] = useState(false);
  const typedOnceRef = useRef(false);

  // Typing effect for greeting
  useEffect(() => {
    const text = "Hey There! I'm Whitney!";
    let i = 0;
    const timer = setInterval(() => {
      setGreeting((t) => t + text.charAt(i));
      i++;
      if (i >= text.length) clearInterval(timer);
    }, 80);
    return () => clearInterval(timer);
  }, []);

  // Existing typing effect
  useEffect(() => {
  const text = "Hey There! I'm Whitney!";
  let i = 0;

  const type = () => {
    setGreeting(text.slice(0, i + 1));
    i++;

    if (i === text.length) {
      // Pause, then restart typing from beginning
      setTimeout(() => {
        i = 0;
        setGreeting("");  // instantly clear
        type();
      }, 2000); // pause before restart
      return;
    }
    setTimeout(type, 100); // typing speed
  };

  type();
}, []);
  // Dark mode toggle
  const toggleDark = () => {
    document.body.classList.toggle("dark-mode");
  };

  // Shooting star cursor
  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.id = "shooting-star-cursor";
    document.body.appendChild(cursor);

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      cursor.style.left = x + "px";
      cursor.style.top = y + "px";

      const trail = document.createElement("div");
      trail.className = "trail";
      trail.style.left = x + "px";
      trail.style.top = y + "px";
      document.body.appendChild(trail);
      setTimeout(() => trail.remove(), 500);
    };

    document.addEventListener("mousemove", onMove);
    return () => {
      document.removeEventListener("mousemove", onMove);
      cursor.remove();
    };
  }, []);

  // Contact form
  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const isEmail = /\S+@\S+\.\S+/.test(email);

    if (!name) return alert("Please enter your name.");
    if (!email) return alert("Please enter your email.");
    if (!isEmail) return alert("Please enter a valid email address.");
    if (!message) return alert("Please enter your message.");

    alert("Thank you! Your message has been sent.");
    form.reset();
  };

  return (
    <>
      <button id="darkModeToggle" onClick={toggleDark}>Toggle Dark Mode</button>

      {/* Navbar */}
      <nav>
        <div className="left">
          <div className="links">
            <a href="#Skills"><span>Skills</span></a>
            <a href="#Experience"><span>Experience</span></a>
            <a href="#Contact"><span>Email</span></a>
          </div>
        </div>
      </nav>

      <main>
        {/*  New greeting section */}
        <section className="greeting-section">
          <h1 className="typing">{greeting}</h1>
        </section>

        {/* Headshot */}
        <section className="headshot">
          <div className="photo">
            <img src={profilePic} width="300" height="300" alt="headshot" className="headshot" loading="eager" />
          </div>
        </section>

        {/* Hero */}
        <section className="hero-section">
          <div className="text">
            <h2 id="Title">{title}</h2>
            <p>
              I’m a growing tech professional with a background in payroll and
              systems management, now building my skill set in app development,
              programming, and data. I bring years of hands-on experience
              working with complex systems and translating detail-heavy processes
              into clear, actionable results.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section id="Skills" className="skills-section">
          <h2>Skills</h2>
          <div className="cells">
            <div className="cell"><img src={cssIcon} alt="CSS" /><span>CSS</span></div>
            <div className="cell"><img src={htmlIcon} alt="HTML" /><span>HTML</span></div>
            <div className="cell"><img src={jsIcon} alt="JavaScript" /><span>JavaScript</span></div>
            <div className="cell"><img src={nodeIcon} alt="Node.js" /><span>Node.js</span></div>
            <div className="cell"><img src={reactIcon} alt="React" /><span>React</span></div>
          </div>
        </section>

        {/* Flip card Experience */}
        <div className={`flip-card ${flipped ? "flipped" : ""}`} onClick={() => setFlipped((f) => !f)}>
          <div className="flip-card-inner">
            <div className="flip-card-front">
              <h2>Click to View Experience</h2>
            </div>
            <div className="flip-card-back">
              <section id="Experience" className="Experience-section">
                <h2>Experience</h2>
                <ul>
                  <li><strong>Paycor:</strong> Senior Client Service Advocate, Payroll — 2021–Present</li>
                  <li><strong>Dialog Direct:</strong> Client Relations Specialist — 2017–2021</li>
                  <li><strong>Buckeye Home Health Services:</strong> Home Care Provider — 2015–2017</li>
                  <li><strong>Newcorp:</strong> DirecTV Protection Plan Associate — 2013–2015</li>
                  <li><strong>Walmart:</strong> Electronics Sales Associate — 2010–2013</li>
                </ul>
              </section>
            </div>
          </div>
        </div>

        {/* Contact */}
        <section id="Contact" className="contact-section">
          <h2>Contact</h2>
          <div className="group">
            <form onSubmit={onSubmit}>
              <label htmlFor="Name">Name</label>
              <input type="text" id="Name" name="name" placeholder="Your Name" />
              <label htmlFor="Email">Email</label>
              <input type="email" id="Email" name="email" placeholder="you@example.com" />
              <label htmlFor="Message">Message</label>
              <textarea id="Message" name="message" rows="8" placeholder="Tell me more..." />
              <button type="submit">Send Message</button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
