// Sankalpa Yoga Studio — Full Website with Images
// Uses: React, Tailwind CSS (or plain CSS), Google Fonts
// Images: Unsplash (free to use)

import { useState, useEffect } from "react";

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1800&q=85&fit=crop",
  about: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=900&q=85&fit=crop",
  parallax: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=1800&q=85&fit=crop",
  cta: "https://images.unsplash.com/photo-1545389336-cf090694435e?w=1800&q=85&fit=crop",
  contact: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&q=85&fit=crop",
  classes: [
    "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=600&q=80&fit=crop",
    "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?w=600&q=80&fit=crop",
    "https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=600&q=80&fit=crop",
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80&fit=crop",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80&fit=crop",
    "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&q=80&fit=crop",
  ],
  gallery: [
    "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&q=85&fit=crop",
    "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&q=85&fit=crop",
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=85&fit=crop",
    "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600&q=85&fit=crop",
    "https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&q=85&fit=crop",
  ],
  teachers: [
    "https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?w=600&q=85&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=85&fit=crop",
    "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=600&q=85&fit=crop",
  ],
};

const CLASSES = [
  { img: IMAGES.classes[0], level: "Beginner", name: "Morning Flow", desc: "Awaken with gentle sun salutations and grounding breathwork.", dur: "60 min" },
  { img: IMAGES.classes[1], level: "Intermediate", name: "Power Vinyasa", desc: "Dynamic sequences building strength, flexibility and endurance.", dur: "75 min" },
  { img: IMAGES.classes[2], level: "All Levels", name: "Yin & Restore", desc: "Deep tissue release with long holds and guided meditation.", dur: "90 min" },
  { img: IMAGES.classes[3], level: "All Levels", name: "Pranayama", desc: "Ancient breathwork to calm the nervous system and expand vitality.", dur: "45 min" },
  { img: IMAGES.classes[4], level: "Advanced", name: "Kundalini Rise", desc: "Kriyas, chanting, and meditation to awaken energy centers.", dur: "90 min" },
  { img: IMAGES.classes[5], level: "Beginner", name: "Hatha Balance", desc: "Classical postures held with intention and deep body awareness.", dur: "60 min" },
];

const TEACHERS = [
  { img: IMAGES.teachers[0], name: "Aria Mehta", role: "Founder & Lead Teacher", spec: "14 years · Vinyasa & Pranayama" },
  { img: IMAGES.teachers[1], name: "Kiran Desai", role: "Restorative Specialist", spec: "9 years · Yin yoga & Meditation" },
  { img: IMAGES.teachers[2], name: "Leila Nouri", role: "Movement Coach", spec: "7 years · Hatha & Applied Anatomy" },
];

const PLANS = [
  { name: "Seeker", price: "₹1,499", desc: "Begin your journey at your own pace.", features: ["4 classes/month", "Online resources", "Community access", "Email support"], featured: false },
  { name: "Devoted", price: "₹2,999", desc: "For those committed to a daily practice.", features: ["Unlimited classes", "1 private session/month", "All workshop access", "Priority booking", "Nutrition guide"], featured: true },
  { name: "Mystic", price: "₹4,999", desc: "Full immersion for the serious practitioner.", features: ["Unlimited classes", "4 private sessions/month", "All workshops", "Retreat discount 20%", "Personal yoga plan", "24/7 support"], featured: false },
];

export default function YogaWebsite() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", cls: "", msg: "" });

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif", background: "#0E1A14", color: "#1A1A18" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
        .serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .class-card-img { transition: transform 0.5s ease; }
        .class-card:hover .class-card-img { transform: scale(1.06); }
        .teacher-card:hover { transform: translateY(-6px); box-shadow: 0 24px 60px rgba(0,0,0,0.12); }
        .teacher-card { transition: transform 0.3s, box-shadow 0.3s; }
        .teacher-img { transition: transform 0.5s; }
        .teacher-card:hover .teacher-img { transform: scale(1.04); }
        .gal-item:hover img { transform: scale(1.06); }
        .gal-item img { transition: transform 0.6s ease; }
        input, select, textarea { outline: none; }
        input:focus, select:focus, textarea:focus { border-color: #2D4A3E !important; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 200, background: "rgba(14,26,20,0.9)", backdropFilter: "blur(18px)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "68px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }} onClick={() => scrollTo("home")}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", border: "1.5px solid rgba(245,200,66,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>☯</div>
          <span className="serif" style={{ fontSize: 21, fontWeight: 600, color: "#F5C842", letterSpacing: 1 }}>Sankalpa</span>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {["About","Classes","Instructors","Pricing","Contact"].map(l => (
            <span key={l} onClick={() => scrollTo(l.toLowerCase())} style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", cursor: "pointer", transition: "color 0.2s" }}
              onMouseOver={e => e.target.style.color="#F5C842"} onMouseOut={e => e.target.style.color="rgba(255,255,255,0.6)"}>{l}</span>
          ))}
        </div>
        <button onClick={() => scrollTo("contact")} style={{ background: "linear-gradient(135deg,#F5C842,#E2A820)", color: "#0E1A14", border: "none", padding: "10px 24px", borderRadius: 30, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
          Book Free Class
        </button>
      </nav>

      {/* HERO */}
      <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url('${IMAGES.hero}')`, backgroundSize: "cover", backgroundPosition: "center 30%", filter: "brightness(0.38)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(14,26,20,0.85) 40%, rgba(14,26,20,0.2) 100%)" }} />
        <div style={{ position: "relative", zIndex: 2, padding: "0 60px", maxWidth: 700 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(245,200,66,0.12)", border: "1px solid rgba(245,200,66,0.28)", padding: "6px 18px", borderRadius: 30, marginBottom: 28 }}>
            <span style={{ fontSize: 12, color: "#F5C842", letterSpacing: 3, textTransform: "uppercase", fontWeight: 500 }}>✦ Now Enrolling · Summer 2025</span>
          </div>
          <h1 className="serif" style={{ fontSize: "clamp(54px, 7.5vw, 98px)", fontWeight: 300, color: "#FAFAF7", lineHeight: 1.0, letterSpacing: -1, marginBottom: 28 }}>
            Find your<br /><span style={{ fontStyle: "italic", color: "#F5C842" }}>sacred</span><br />stillness
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.62)", lineHeight: 1.85, maxWidth: 480, marginBottom: 44, fontWeight: 300 }}>
            Ancient wisdom. Modern practice. A studio where every breath brings you closer to yourself.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("classes")} style={{ background: "linear-gradient(135deg,#F5C842,#E2A820)", color: "#0E1A14", border: "none", padding: "14px 32px", borderRadius: 40, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Explore Classes</button>
            <button onClick={() => scrollTo("contact")} style={{ background: "transparent", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.25)", padding: "13px 30px", borderRadius: 40, fontSize: 15, cursor: "pointer" }}>Free Trial →</button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div style={{ background: "#F5C842", padding: "20px 40px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          {[["2,400+","Students"],["12","Instructors"],["6","Class Styles"],["8","Years Active"],["98%","Recommend Us"]].map(([n,l],i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div className="serif" style={{ fontSize: 32, fontWeight: 600, color: "#0E1A14", lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: 11, color: "rgba(14,26,20,0.6)", letterSpacing: "1.5px", textTransform: "uppercase", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 600 }}>
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img src={IMAGES.about} alt="Yoga practice" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(14,26,20,0.2),transparent)" }} />
        </div>
        <div style={{ background: "#FAFAF7", padding: "80px 64px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <p style={{ fontSize: 11, color: "#2D4A3E", letterSpacing: 4, textTransform: "uppercase", marginBottom: 20, fontWeight: 500 }}>Our Philosophy</p>
          <h2 className="serif" style={{ fontSize: "clamp(34px,3.5vw,50px)", fontWeight: 300, lineHeight: 1.18, marginBottom: 24, color: "#0E1A14" }}>
            Yoga is not a<br /><span style={{ fontStyle: "italic", color: "#2D4A3E" }}>destination</span>,<br />it's a homecoming.
          </h2>
          <p style={{ fontSize: 15, color: "#5A5A50", lineHeight: 1.9, fontWeight: 300, marginBottom: 16 }}>At Sankalpa — meaning 'sacred intention' — we believe every body is a yoga body. Our studio was born from the conviction that this ancient practice belongs to everyone.</p>
          <p style={{ fontSize: 15, color: "#5A5A50", lineHeight: 1.9, fontWeight: 300, marginBottom: 36 }}>We blend traditional lineages with contemporary movement science to create a space where you genuinely transform — not just physically, but in how you inhabit your life.</p>
          <div style={{ display: "flex", gap: 16 }}>
            {[["🌿","300+ Postures"],["🧘","Mindful Focus"],["🫁","Breathwork"]].map(([ic,lb]) => (
              <div key={lb} style={{ flex: 1, padding: 18, background: "#F2F0E8", borderRadius: 12, textAlign: "center" }}>
                <div style={{ fontSize: 22, marginBottom: 6 }}>{ic}</div>
                <div style={{ fontSize: 12, fontWeight: 500, color: "#2D4A3E" }}>{lb}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLASSES */}
      <section id="classes" style={{ padding: "100px 0", background: "#0E1A14" }}>
        <div style={{ textAlign: "center", marginBottom: 60, padding: "0 40px" }}>
          <p style={{ fontSize: 11, color: "rgba(245,200,66,0.6)", letterSpacing: 4, textTransform: "uppercase", marginBottom: 16 }}>What We Offer</p>
          <h2 className="serif" style={{ fontSize: "clamp(34px,4vw,52px)", fontWeight: 300, color: "#FAFAF7" }}>Classes for every <span style={{ fontStyle: "italic", color: "#F5C842" }}>soul</span></h2>
        </div>
        <div style={{ display: "flex", gap: 20, overflowX: "auto", padding: "4px 40px 16px", scrollbarWidth: "none" }}>
          {CLASSES.map((c, i) => (
            <div key={i} className="class-card" style={{ minWidth: 280, borderRadius: 20, overflow: "hidden", position: "relative", flexShrink: 0, cursor: "pointer" }}>
              <img className="class-card-img" src={c.img} alt={c.name} style={{ width: "100%", height: 360, objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(14,26,20,0.95) 0%, rgba(14,26,20,0.3) 55%, transparent 100%)" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 24px" }}>
                <span style={{ display: "inline-block", background: "rgba(245,200,66,0.18)", border: "1px solid rgba(245,200,66,0.35)", color: "#F5C842", fontSize: 10, padding: "3px 12px", borderRadius: 16, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 10 }}>{c.level}</span>
                <div className="serif" style={{ fontSize: 22, fontWeight: 400, color: "#FAFAF7", marginBottom: 8 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.58)", lineHeight: 1.6 }}>{c.desc}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 8 }}>⏱ {c.dur}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <button onClick={() => scrollTo("contact")} style={{ background: "linear-gradient(135deg,#F5C842,#E2A820)", color: "#0E1A14", border: "none", padding: "14px 36px", borderRadius: 40, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Book a Class Today</button>
        </div>
      </section>

      {/* PARALLAX QUOTE */}
      <div style={{ position: "relative", height: 440, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: "-60px 0", backgroundImage: `url('${IMAGES.parallax}')`, backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed", filter: "brightness(0.32)" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(14,26,20,0.5)" }} />
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 40px" }}>
          <p className="serif" style={{ fontSize: "clamp(26px,4.5vw,52px)", fontWeight: 300, color: "#FAFAF7", fontStyle: "italic", lineHeight: 1.3, maxWidth: 800, marginBottom: 16 }}>
            "Yoga is the journey of the self,<br />through the self, to the self."
          </p>
          <p style={{ fontSize: 13, color: "#F5C842", letterSpacing: 3 }}>— Bhagavad Gita</p>
        </div>
      </div>

      {/* GALLERY MOSAIC */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "280px 280px", gap: 4 }}>
        {IMAGES.gallery.map((img, i) => (
          <div key={i} className="gal-item" style={{ overflow: "hidden", position: "relative", gridRow: i === 0 ? "span 2" : undefined }}>
            <img src={img} alt="Yoga gallery" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            <div style={{ position: "absolute", inset: 0, background: "rgba(14,26,20,0)", transition: "background 0.3s" }} />
          </div>
        ))}
      </div>

      {/* INSTRUCTORS */}
      <section id="instructors" style={{ padding: "100px 40px", background: "#FAFAF7" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontSize: 11, color: "#2D4A3E", letterSpacing: 4, textTransform: "uppercase", marginBottom: 16 }}>Your Guides</p>
          <h2 className="serif" style={{ fontSize: "clamp(34px,4vw,50px)", fontWeight: 300, color: "#0E1A14" }}>Meet the <span style={{ fontStyle: "italic", color: "#2D4A3E" }}>teachers</span></h2>
        </div>
        <div style={{ maxWidth: 1060, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {TEACHERS.map((t, i) => (
            <div key={i} className="teacher-card" style={{ borderRadius: 20, overflow: "hidden", background: "#F2F0E8" }}>
              <div style={{ height: 300, overflow: "hidden", position: "relative" }}>
                <img className="teacher-img" src={t.img} alt={t.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(14,26,20,0.6) 0%, transparent 50%)" }} />
              </div>
              <div style={{ padding: "24px 24px 28px" }}>
                <div className="serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 4, color: "#0E1A14" }}>{t.name}</div>
                <div style={{ fontSize: 12, color: "#2D4A3E", fontWeight: 600, letterSpacing: "0.5px", marginBottom: 8, textTransform: "uppercase" }}>{t.role}</div>
                <div style={{ fontSize: 13, color: "#888", lineHeight: 1.5 }}>{t.spec}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ padding: "100px 40px", background: "#0E1A14" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontSize: 11, color: "rgba(245,200,66,0.6)", letterSpacing: 4, textTransform: "uppercase", marginBottom: 16 }}>Investment</p>
          <h2 className="serif" style={{ fontSize: "clamp(34px,4vw,52px)", fontWeight: 300, color: "#FAFAF7" }}>Choose your <span style={{ fontStyle: "italic", color: "#F5C842" }}>path</span></h2>
        </div>
        <div style={{ maxWidth: 1060, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, alignItems: "start" }}>
          {PLANS.map((p, i) => (
            <div key={i} style={{ borderRadius: 22, overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ padding: "36px 32px 28px", background: p.featured ? "linear-gradient(135deg,#2D4A3E,#1A3028)" : "rgba(255,255,255,0.04)" }}>
                {p.featured && <div style={{ display: "inline-block", background: "#F5C842", color: "#0E1A14", fontSize: 10, fontWeight: 700, padding: "3px 14px", borderRadius: 20, letterSpacing: 1, textTransform: "uppercase", marginBottom: 16 }}>Most Popular</div>}
                <div className="serif" style={{ fontSize: 26, fontWeight: 400, color: "#FAFAF7", marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginBottom: 24, lineHeight: 1.6 }}>{p.desc}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span className="serif" style={{ fontSize: 44, fontWeight: 600, color: "#F5C842" }}>{p.price}</span>
                  <span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>/month</span>
                </div>
              </div>
              <div style={{ padding: "28px 32px", background: "rgba(0,0,0,0.15)" }}>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: j < p.features.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none", fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
                    <span style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(245,200,66,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#F5C842", flexShrink: 0 }}>✓</span>
                    {f}
                  </div>
                ))}
                <button onClick={() => scrollTo("contact")} style={{ marginTop: 24, display: "block", width: "100%", padding: 14, borderRadius: 40, fontSize: 14, fontWeight: 600, cursor: "pointer", border: "none", background: p.featured ? "linear-gradient(135deg,#F5C842,#E2A820)" : "transparent", color: p.featured ? "#0E1A14" : "rgba(255,255,255,0.7)", outline: p.featured ? "none" : "1.5px solid rgba(255,255,255,0.2)" }}>
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: "relative", minHeight: 400, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url('${IMAGES.cta}')`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.28)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(14,26,20,0.7),rgba(14,26,20,0.4))" }} />
        <div style={{ position: "relative", zIndex: 2, padding: "0 40px" }}>
          <h2 className="serif" style={{ fontSize: "clamp(38px,6vw,68px)", fontWeight: 300, color: "#FAFAF7", lineHeight: 1.1, marginBottom: 20 }}>Your first class is<br /><span style={{ fontStyle: "italic", color: "#F5C842" }}>always free</span></h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.62)", marginBottom: 40, lineHeight: 1.7, fontWeight: 300, maxWidth: 500, margin: "0 auto 40px" }}>No experience needed. Just bring yourself, an open mind, and we'll take care of the rest.</p>
          <button onClick={() => scrollTo("contact")} style={{ background: "linear-gradient(135deg,#F5C842,#E2A820)", color: "#0E1A14", border: "none", padding: "16px 40px", borderRadius: 40, fontSize: 16, fontWeight: 600, cursor: "pointer" }}>Book a Free Class →</button>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 600 }}>
        <div style={{ position: "relative", overflow: "hidden" }}>
          <img src={IMAGES.contact} alt="Yoga studio" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
        <div style={{ background: "#FAFAF7", padding: "80px 64px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <p style={{ fontSize: 11, color: "#2D4A3E", letterSpacing: 4, textTransform: "uppercase", marginBottom: 18 }}>Reach Out</p>
          <h2 className="serif" style={{ fontSize: "clamp(30px,3.5vw,44px)", fontWeight: 300, lineHeight: 1.2, marginBottom: 20, color: "#0E1A14" }}>Begin your <span style={{ fontStyle: "italic", color: "#2D4A3E" }}>practice</span> today</h2>
          <p style={{ fontSize: 14, color: "#666", lineHeight: 1.8, marginBottom: 32, fontWeight: 300 }}>Drop us a message and one of our teachers will reach out personally.</p>
          {[["📍","Studio","12 Serenity Lane, Bandra West, Mumbai"],["📞","Phone","+91 98765 43210"],["✉️","Email","hello@sankalpa.studio"]].map(([ic,lb,val]) => (
            <div key={lb} style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 18 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "#E8F0EC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{ic}</div>
              <div><div style={{ fontSize: 10, color: "#aaa", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 2 }}>{lb}</div><div style={{ fontSize: 14, color: "#333" }}>{val}</div></div>
            </div>
          ))}
          {!submitted ? (
            <div style={{ marginTop: 8 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name" style={{ padding: "13px 16px", border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 12, fontSize: 14, fontFamily: "inherit", background: "#F8F8F5", color: "#1A1A18", marginBottom: 14 }} />
                <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email address" style={{ padding: "13px 16px", border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 12, fontSize: 14, fontFamily: "inherit", background: "#F8F8F5", color: "#1A1A18", marginBottom: 14 }} />
              </div>
              <select value={form.cls} onChange={e => setForm({...form, cls: e.target.value})} style={{ width: "100%", padding: "13px 16px", border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 12, fontSize: 14, fontFamily: "inherit", background: "#F8F8F5", color: "#1A1A18", marginBottom: 14, appearance: "none" }}>
                <option value="">Which class interests you?</option>
                {CLASSES.map(c => <option key={c.name}>{c.name}</option>)}
              </select>
              <textarea value={form.msg} onChange={e => setForm({...form, msg: e.target.value})} rows={3} placeholder="Tell us about yourself..." style={{ width: "100%", padding: "13px 16px", border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 12, fontSize: 14, fontFamily: "inherit", background: "#F8F8F5", color: "#1A1A18", marginBottom: 14, resize: "none" }} />
              <button onClick={() => { if(form.name && form.email) setSubmitted(true); }} style={{ width: "100%", padding: 15, background: "linear-gradient(135deg,#2D4A3E,#1A3028)", color: "#FAFAF7", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Send Message</button>
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "40px 20px", background: "#F2F0E8", borderRadius: 16 }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>🙏</div>
              <h3 className="serif" style={{ fontSize: 28, marginBottom: 10, color: "#0E1A14", fontWeight: 400 }}>Namaste, {form.name}!</h3>
              <p style={{ color: "#666", lineHeight: 1.7, fontSize: 14 }}>We'll reach out within 24 hours to welcome you to the mat.</p>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#060E09", padding: "60px 40px 32px" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 22 }}>☯</span>
                <span className="serif" style={{ fontSize: 22, color: "#F5C842", fontWeight: 600 }}>Sankalpa</span>
              </div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.75, maxWidth: 240 }}>Sacred intention. Conscious movement. A home for every seeker on the path.</p>
            </div>
            {[["Practice",["Morning Flow","Power Vinyasa","Yin & Restore","Pranayama","Kundalini Rise"]],["Studio",["About Us","Teachers","Schedule","Pricing","Contact"]],["Hours",["Mon–Fri: 6am–9pm","Saturday: 7am–6pm","Sunday: 7am–3pm"]]].map(([title, links]) => (
              <div key={title}>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: 18 }}>{title}</div>
                {links.map(l => <div key={l} style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 10, cursor: "pointer" }}>{l}</div>)}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>© 2025 Sankalpa Studio · All rights reserved</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Made with 🤍 in Mumbai</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
