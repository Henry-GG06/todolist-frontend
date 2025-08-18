import { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const fazerLogin = async () => {
    try {
      const res = await axios.post('http://localhost:3001/auth/login', {
        username: email,
        password: senha,
      });

      console.log('Login realizado com sucesso', res.data);
      localStorage.setItem('token', res.data.access_token);

      setErro('');
    } catch (err: unknown) {
      console.error('Erro ao fazer login:', err);
      setErro('E-mail ou senha inválidos');
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded shadow space-y-4">
      <h1 className="text-xl font-bold text-center">Login</h1>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail"
        className="w-full p-2 border rounded"
      />

      <input
        type="password"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        placeholder="Senha"
        className="w-full p-2 border rounded"
      />

      <button
        onClick={fazerLogin}
        className="bg-blue-600 text-white w-full py-2 rounded"
      >
        Entrar
      </button>

      {erro && <p className="text-red-500 text-center">{erro}</p>}
    </div>
  );
}