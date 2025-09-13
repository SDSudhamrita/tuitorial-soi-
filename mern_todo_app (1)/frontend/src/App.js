import React, { useState, useEffect } from 'react';
import Auth from './components/Auth';
import TodoApp from './components/TodoApp';
export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  useEffect(()=> {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);
  return token ? <TodoApp token={token} onLogout={()=>setToken(null)} /> : <Auth onAuth={(t)=>setToken(t)} />;
}
