export default function Home() {
  return (
    <main>
      {/* Nav */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 48px', borderBottom: '1px solid #222' }}>
        <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.5px' }}>CQ</div>
        <div style={{ display: 'flex', gap: 32 }}>
          <a href="#solutions" style={{ color: '#aaa', textDecoration: 'none' }}>Solutions</a>
          <a href="#customers" style={{ color: '#aaa', textDecoration: 'none' }}>Customers</a>
          <a href="#data" style={{ color: '#aaa', textDecoration: 'none' }}>Data</a>
        </div>
        <button style={{ background: '#fff', color: '#000', border: 'none', padding: '10px 20px', borderRadius: 6, fontWeight: 600, cursor: 'pointer' }}>Get Started</button>
      </nav>

      {/* Hero */}
      <section style={{ padding: '120px 48px', textAlign: 'center', maxWidth: 1000, margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-2px', margin: 0 }}>
          Reliable AI Systems<br />for Critical Decisions
        </h1>
        <p style={{ fontSize: 20, color: '#888', marginTop: 24, maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>
          The world's most important decisions need reliable AI. We build systems that work — from data to deployment.
        </p>
        <div style={{ marginTop: 40, display: 'flex', gap: 16, justifyContent: 'center' }}>
          <button style={{ background: '#fff', color: '#000', border: 'none', padding: '14px 28px', borderRadius: 8, fontSize: 16, fontWeight: 600 }}>Explore Platform</button>
          <button style={{ background: 'transparent', color: '#fff', border: '1px solid #333', padding: '14px 28px', borderRadius: 8, fontSize: 16 }}>Contact Sales</button>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '80px 48px', background: '#111', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: 48, fontWeight: 700 }}>90%</div>
          <div style={{ color: '#888', marginTop: 8 }}>of leading AI model builders</div>
        </div>
        <div>
          <div style={{ fontSize: 48, fontWeight: 700 }}>10+</div>
          <div style={{ color: '#888', marginTop: 8 }}>years powering breakthroughs</div>
        </div>
        <div>
          <div style={{ fontSize: 48, fontWeight: 700 }}>25%</div>
          <div style={{ color: '#888', marginTop: 8 }}>contributors with advanced degrees</div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" style={{ padding: '100px 48px', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ fontSize: 42, fontWeight: 700, marginBottom: 16 }}>AI systems that actually work</h2>
        <p style={{ color: '#888', fontSize: 18, maxWidth: 600 }}>Most AI deployments fail. We find the right use case, build the system, and own the outcome.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginTop: 48 }}>
          {[
            { title: 'Data Engine', desc: 'High-quality training data sourced and curated for frontier models.' },
            { title: 'Applications', desc: 'End-to-end AI systems built for enterprise and government.' },
            { title: 'Evaluation', desc: 'Rigorous benchmarks that set the standard for model capability.' },
          ].map((item) => (
            <div key={item.title} style={{ border: '1px solid #222', borderRadius: 12, padding: 28 }}>
              <h3 style={{ margin: '0 0 12px', fontSize: 22 }}>{item.title}</h3>
              <p style={{ color: '#888', margin: 0, lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customers */}
      <section id="customers" style={{ padding: '80px 48px', background: '#0f0f0f' }}>
        <h2 style={{ textAlign: 'center', fontSize: 32, marginBottom: 48 }}>Trusted by the world's leading organizations</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 48, opacity: 0.7 }}>
          {['Meta', 'Mayo Clinic', 'BP', 'Time', 'Universal Robots', 'Cengage'].map((name) => (
            <div key={name} style={{ fontSize: 20, fontWeight: 600, color: '#666' }}>{name}</div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '48px', borderTop: '1px solid #222', textAlign: 'center', color: '#666', fontSize: 14 }}>
        <div>CQ · Reliable AI for the world’s most important decisions</div>
        <div style={{ marginTop: 8 }}>ai.cq.je</div>
      </footer>
    </main>
  );
}
