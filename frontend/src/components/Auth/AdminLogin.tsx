
export default function AdminLogin() {
  const login = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "admin", password: "admin123" }),
    });
    const data = await res.json();
    localStorage.setItem("token", data.token);
  };

  return <button onClick={login}>Admin Login</button>;
}
