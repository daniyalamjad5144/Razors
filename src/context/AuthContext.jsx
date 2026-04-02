import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user session exists in localStorage
        const storedUser = localStorage.getItem('hustlers_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const signup = (userData) => {
        // Mock signup: store in localStorage 'users' array
        const users = JSON.parse(localStorage.getItem('hustlers_registered_users') || '[]');
        const userExists = users.find(u => u.email === userData.email);
        
        if (userExists) {
            throw new Error('User already exists with this email');
        }

        const newUser = { 
            ...userData, 
            id: Date.now(),
            createdAt: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
        };
        users.push(newUser);


        localStorage.setItem('hustlers_registered_users', JSON.stringify(users));
        
        // Auto login after signup
        setUser(newUser);
        localStorage.setItem('hustlers_user', JSON.stringify(newUser));
        return newUser;
    };

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('hustlers_registered_users') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (!foundUser) {
            throw new Error('Invalid email or password');
        }

        setUser(foundUser);
        localStorage.setItem('hustlers_user', JSON.stringify(foundUser));
        return foundUser;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('hustlers_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
