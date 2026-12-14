import{io}from'socket.io-client'; export const connectSocket=token=>io(import.meta.env.VITE_SOCKET_URL||'http://localhost:5000',{auth:{token}});
