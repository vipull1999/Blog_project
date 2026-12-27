import { useState } from 'react';
import api from '../api/axios';

function Login({ onLogin }) {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            await api.get('/posts/getallposts', {
                auth: {
                    username: username,
                    password: password
                }
            });

            // Credentials ko future API requests ke liye set karna
            api.defaults.auth = {
                username: username,
                password: password
            };

            onLogin();

        } catch (err) {
            console.error(err);
            setError('Invalid username or password');
        }
    };

    return (
        <div style={styles.container}>

            <form onSubmit={handleLogin} style={styles.form}>

                <h2>Blog Login</h2>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={styles.input}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.input}
                    required
                />

                {error && <p style={{ color: 'red' }}>{error}</p>}

                <button type="submit" style={styles.button}>
                    Login
                </button>

            </form>

        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    form: {
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        width: '350px',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    input: {
        padding: '12px',
        border: '1px solid #cbd5e1',
        borderRadius: '6px'
    },
    button: {
        padding: '12px',
        backgroundColor: '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer'
    }
};

export default Login;