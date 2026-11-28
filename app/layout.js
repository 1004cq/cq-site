export const metadata = {
  title: 'CQ | Reliable AI Systems for Critical Decisions',
  description: 'Building reliable AI systems that power the world\'s most important decisions.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif', background: '#0a0a0a', color: '#fff' }}>
        {children}
      </body>
    </html>
  );
}
