import{createContext,useContext,useEffect,useState}from'react';import api from'../services/api.js';
const C=createContext(null);
export function AuthProvider({children}){
 const[user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('fr_user'))}catch{return null}});
 useEffect(()=>{if(localStorage.getItem('fr_token'))api.get('/auth/me').then(r=>setUser(r.data.data.user)).catch(()=>{localStorage.removeItem('fr_token');localStorage.removeItem('fr_user');setUser(null)})},[]);
 useEffect(()=>{if(user)localStorage.setItem('fr_user',JSON.stringify(user));else localStorage.removeItem('fr_user')},[user]);
 async function login(email,password){const r=await api.post('/auth/login',{email,password});localStorage.setItem('fr_token',r.data.data.token);setUser(r.data.data.user)}
 async function register(form){const r=await api.post('/auth/register',form);localStorage.setItem('fr_token',r.data.data.token);setUser(r.data.data.user)}
 function logout(){localStorage.removeItem('fr_token');localStorage.removeItem('fr_user');setUser(null)}
 return <C.Provider value={{user,login,register,logout}}>{children}</C.Provider>;
}
export const useAuth=()=>useContext(C);
