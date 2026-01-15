import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '@/components/Footer/Footer';

export const metadata = {
  title: "HEOA",
  description: "Heavy Equipment Operators Association",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}