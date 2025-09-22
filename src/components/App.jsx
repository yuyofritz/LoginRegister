import { useState } from 'react';
import '../index.css';
import Navbar from './navbar';
import Home from './Home';
import RegisterPage from './RegisterPage';
import Footer from './footer';

const App = () => {
  const [page, setPage] = useState('login'); // 'home', 'register', 'login'

  return (
    <div className="app-container">
      <Navbar setPage={setPage} />

      <main className="main-content">
        {page === 'home' && <Home />}
        {page === 'register' && <RegisterPage />}

        {page === 'login' && (
          <div className="login-container">
            <div className="login-card">
              <h2>Login</h2>
              <label>Email</label>
              <input placeholder="Email" type="email" />
              <label>Contraseña</label>
              <input placeholder="Contraseña" type="password" />
              <button>Enviar</button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
  