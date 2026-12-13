import '../styles/globals.css';
import { AuthProvider } from '../components/auth/auth-provider';
import Header from '../components/header/header';

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Header />
      <main className="page-content">
        <Component {...pageProps} />
      </main>
    </AuthProvider>
  );
}
