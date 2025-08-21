import { useEffect, useState } from 'react';
import axios from 'axios';

type Tarefa = {
  id: number;
  descricao: string;
  concluida: boolean;
  createdAt: string;
};

export default function Home() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [descricao, setDescricao] = useState('');
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [novaDescricao, setNovaDescricao] = useState('');

  const API_URL = 'http://localhost:3001/tarefas';

  const carregar = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTarefas(res.data);
    } catch (err) {
      console.error(err);
      alert("Erro ao carregar tarefas. Faça login novamente.");
      window.location.href = "/login";
    }
  };

  const adicionar = async () => {
    if (!descricao.trim()) return;
    try {
      const token = localStorage.getItem("token");
      await axios.post(API_URL, { descricao }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDescricao('');
      carregar();
    } catch (err) {
      console.error(err);
      alert("Erro ao adicionar tarefa. Faça login novamente.");
    }
  };

  const alternar = async (id: number) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(`${API_URL}/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      carregar();
    } catch (err) {
      console.error(err);
      alert("Erro ao atualizar tarefa.");
    }
  };

  const remover = async (id: number) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      carregar();
    } catch (err) {
      console.error(err);
      alert("Erro ao remover tarefa.");
    }
  };

  const salvarEdicao = async (id: number) => {
    if (!novaDescricao.trim()) return;
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `${API_URL}/${id}/descricao`,
        { descricao: novaDescricao },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditandoId(null);
      setNovaDescricao('');
      carregar();
    } catch (err) {
      console.error(err);
      alert("Erro ao editar tarefa.");
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h1 className="text-xl font-bold text-center">To-do List</h1>

      <div className="flex">
        <input
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && adicionar()}
          placeholder="Nova tarefa"
          className="flex-1 p-2 border rounded-l"
        />
        <button onClick={adicionar} className="bg-blue-500 text-white px-4 rounded-r">
          +
        </button>
      </div>

      <ul className="space-y-2">
        {tarefas.map((t) => (
          <li
            key={t.id}
            className="flex justify-between items-center bg-gray-100 p-2 rounded"
          >
            {editandoId === t.id ? (
              <input
                value={novaDescricao}
                onChange={(e) => setNovaDescricao(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && salvarEdicao(t.id)}
                className="flex-1 p-1 border rounded mr-2"
              />
            ) : (
              <span
                onClick={() => alternar(t.id)}
                className={`flex-1 cursor-pointer ${
                  t.concluida ? 'line-through text-gray-500' : ''
                }`}
              >
                {t.descricao}
              </span>
            )}

            {editandoId === t.id ? (
              <button
                onClick={() => salvarEdicao(t.id)}
                className="text-green-600 font-bold ml-2"
              >
                💾
              </button>
            ) : (
              <button
                onClick={() => {
                  setEditandoId(t.id);
                  setNovaDescricao(t.descricao);
                }}
                className="text-blue-600 font-bold ml-2"
              >
                ✏️
              </button>
            )}

            <button
              onClick={() => remover(t.id)}
              className="text-red-600 font-bold ml-2"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
