
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";

export default function useAuthWebSocket(onMessage) {
  const dispatch = useDispatch();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    const ws = new WebSocket(
      `ws://localhost:8000/ws?token=${token}`
    );

    ws.onmessage = e => {
      onMessage(JSON.parse(e.data));
    };

    ws.onerror = () => {
      dispatch(logout());
    };

    return () => ws.close();
  }, [token, dispatch, onMessage]);
}