import React, { useState, useEffect } from 'react';
const API = process.env.REACT_APP_API || 'http://localhost:5000/api';
export default function TodoApp({ token, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const headers = { 'Content-Type':'application/json', 'Authorization': 'Bearer ' + token };
  const load = async ()=> {
    const res = await fetch(`${API}/tasks`, { headers });
    if (res.ok) setTasks(await res.json());
    else { if (res.status===401) onLogout(); }
  };
  useEffect(()=> { load(); }, []);
  const add = async e => {
    e.preventDefault();
    if (!text) return;
    const res = await fetch(`${API}/tasks`, { method:'POST', headers, body: JSON.stringify({ content:text }) });
    if (res.ok) { setText(''); setTasks(prev=>[await res.json(), ...prev]); }
  };
  const toggle = async t => {
    const res = await fetch(`${API}/tasks/${t._id}`, { method:'PUT', headers, body: JSON.stringify({ completed: !t.completed }) });
    if (res.ok) setTasks(tasks.map(x=> x._id===t._id ? await res.json() : x));
  };
  const remove = async id => {
    const res = await fetch(`${API}/tasks/${id}`, { method:'DELETE', headers });
    if (res.ok) setTasks(tasks.filter(t=>t._id!==id));
  };
  const edit = async (id, newText) => {
    const res = await fetch(`${API}/tasks/${id}`, { method:'PUT', headers, body: JSON.stringify({ content:newText }) });
    if (res.ok) setTasks(tasks.map(x=> x._id===id ? await res.json() : x));
  };
  return (
    <div style={{maxWidth:700, margin:'20px auto', padding:20}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>My To-Do</h2>
        <button onClick={onLogout}>Logout</button>
      </div>
      <form onSubmit={add} style={{display:'flex', gap:8}}>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder='Add a task' style={{flex:1}} />
        <button type='submit'>Add</button>
      </form>
      <ul style={{listStyle:'none', padding:0, marginTop:12}}>
        {tasks.map(t=> (
          <li key={t._id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:8, borderBottom:'1px solid #eee'}}>
            <div>
              <input type='checkbox' checked={t.completed} onChange={()=>toggle(t)} />
              <EditableText text={t.content} onSave={(newText)=>edit(t._id, newText)} />
            </div>
            <button onClick={()=>remove(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
function EditableText({ text, onSave }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(text);
  useEffect(()=> setValue(text), [text]);
  if (!editing) return <span onDoubleClick={()=>setEditing(true)} style={{marginLeft:8}}>{text}</span>;
  return (
    <span style={{marginLeft:8}}>
      <input value={value} onChange={e=>setValue(e.target.value)} />
      <button onClick={()=>{ setEditing(false); if (value!==text) onSave(value);}}>Save</button>
    </span>
  );
}
