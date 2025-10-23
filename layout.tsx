import './globals.css';
import Footer from '../components/Footer';

export const metadata = {
  title: 'GSS Connect',
  description: 'Die iOS-Schul-App der GSS Tübingen',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="bg-white text-black dark:bg-black dark:text-white">
        <nav className="flex justify-center gap-4 p-4 bg-gray-100 dark:bg-gray-900">
          <a href="/dashboard" className="hover:underline">Start</a>
          <a href="/chat" className="hover:underline">Chat</a>
          <a href="/schedule" className="hover:underline">Stundenplan</a>
          <a href="/homework" className="hover:underline">Hausaufgaben</a>
          <a href="/profile" className="hover:underline">Profil</a>
        </nav>
        {children}
        <Footer />
      </body>
    </html>
  );
}
