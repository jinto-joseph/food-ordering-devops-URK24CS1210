import{Routes,Route,Navigate,Link}from'react-router-dom';
import{AuthProvider,useAuth}from'./context/AuthContext.jsx';
import Login from'./pages/Login.jsx';import Register from'./pages/Register.jsx';
import Customer from'./pages/customer/Dashboard.jsx';import Owner from'./pages/restaurant/Dashboard.jsx';import Delivery from'./pages/delivery/Dashboard.jsx';
function Home(){const{user,logout}=useAuth();if(!user)return <Navigate to="/login"/>;const paths={customer:'/customer',restaurant_owner:'/restaurant',delivery_partner:'/delivery'};
return <><header><Link to="/">FoodRush</Link><span>{user.name} · {user.role}</span><button onClick={logout}>Log out</button></header><Routes>
<Route path="/customer" element={user.role==='customer'?<Customer/>:<Navigate to={paths[user.role]}/>}/>
<Route path="/restaurant" element={user.role==='restaurant_owner'?<Owner/>:<Navigate to={paths[user.role]}/>}/>
<Route path="/delivery" element={user.role==='delivery_partner'?<Delivery/>:<Navigate to={paths[user.role]}/>}/>
<Route path="*" element={<Navigate to={paths[user.role]}/>}/></Routes></>}
function Pages(){const{user}=useAuth();return <Routes><Route path="/login" element={user?<Home/>:<Login/>}/><Route path="/register" element={user?<Home/>:<Register/>}/><Route path="/*" element={<Home/>}/></Routes>}
export default function App(){return <AuthProvider><Pages/></AuthProvider>}
