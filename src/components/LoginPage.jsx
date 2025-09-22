import { useState } from 'react';
import { Form, Button, Container, Alert } from 'react-bootstrap';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setMessage('Todos los campos son obligatorios');
            return;
        }
        if (password.length < 6) {
            setMessage('La contraseña debe tener al menos 6 caracteres');
            return;
        }
        setMessage('Login exitoso');
    };

    return (
        <Container className="mt-5">
            <h2 className="text-center">Login</h2>
            <Form onSubmit={handleSubmit} className="w-50 mx-auto">
                <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Contraseña</Form.Label>
                    <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" required />
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100">Enviar</Button>
            </Form>
            {message && <Alert variant={message.includes('exitoso') ? 'success' : 'danger'} className="mt-3 w-50 mx-auto">{message}</Alert>}
        </Container>
    );
};

export default LoginPage;