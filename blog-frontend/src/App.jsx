import { useState } from 'react';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import EditPost from './pages/EditPost';
import Login from './pages/Login';

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Login nahi hua toh Login page dikhao
    if (!isLoggedIn) {
        return (
            <Login onLogin={() => setIsLoggedIn(true)} />
        );
    }

    // Login successful hone par Blog pages dikhao
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/create" element={<CreatePost />} />

                <Route path="/edit/:id" element={<EditPost />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;