const API_URL = "http://localhost:3000";

export async function login(username: string, password: string) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) throw new Error("Login falhou");
  return res.json();
}

export async function getTarefas() {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/tarefas`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Não autorizado");
  return res.json();
}

export async function adicionarTarefa(descricao: string) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/tarefas`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ descricao }),
  });
  return res.json();
}

export async function alternarTarefa(id: number) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/tarefas/${id}`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function removerTarefa(id: number) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/tarefas/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}
