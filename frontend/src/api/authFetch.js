import store from "../store/store";
import { logout } from "../store/authSlice";

export async function authFetch(url, options = {}) {
  const token = localStorage.getItem("token");

  const res = await fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
  });

  if (res.status === 401) {
    store.dispatch(logout());
    throw new Error("Session expired");
  }

  return res;
}
