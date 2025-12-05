import '../styles/globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Sinhala-English Tutor',
  description: 'Learn English with Sinhala support',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="app-body">
        <div className="container" style={{ position: 'relative' }}>
          <div className="floating-shapes" aria-hidden>
            <span className="shape s1"></span>
            <span className="shape s2"></span>
            <span className="shape s3"></span>
          </div>

          <header className="site-header">
            <div className="brand">
              <span className="mascot" aria-hidden>🦊</span>
              <h1>📚 Sinhala–English Tutor</h1>
            </div>
            <div className="header-actions">
              <Link href="/mcq" className="btn pulse" aria-label="MCQ quizzes">MCQ</Link>
              <p className="tag">Fun, friendly English learning for kids</p>
            </div>
          </header>

          <main>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
