import React, { useState } from 'react';
const API = process.env.REACT_APP_API || 'http://localhost:5000/api';
export default function Auth({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username:'', email:'', password:'' });
  const handle = e => setForm({...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault();
    const url = isLogin ? `${API}/auth/login` : `${API}/auth/register`;
    const body = isLogin ? { email: form.email, password: form.password } : { username: form.username, email: form.email, password: form.password };
    const res = await fetch(url, { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(body) });
    const data = await res.json();
    if (res.ok) onAuth(data.token);
    else alert(data.message || 'Error');
  };
  return (
    <div style={{maxWidth:400, margin:'40px auto', padding:20, border:'1px solid #ddd', borderRadius:8}}>
      <h3>{isLogin ? 'Login' : 'Register'}</h3>
      {!isLogin && <input name='username' value={form.username} onChange={handle} placeholder='Username' style={{width:'100%',margin:'6px 0'}} />}
      <input name='email' value={form.email} onChange={handle} placeholder='Email' style={{width:'100%',margin:'6px 0'}} />
      <input name='password' type='password' value={form.password} onChange={handle} placeholder='Password' style={{width:'100%',margin:'6px 0'}} />
      <button onClick={submit} style={{width:'100%',padding:8,marginTop:8}}>{isLogin ? 'Login' : 'Register'}</button>
      <div style={{marginTop:10, textAlign:'center'}}>
        <button onClick={()=>setIsLogin(!isLogin)}>{isLogin ? 'Need an account?' : 'Have an account?'}</button>
      </div>
    </div>
  );
}
