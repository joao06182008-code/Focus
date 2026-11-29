import { useState } from 'react';

export function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const handleSubmit = (evento) => {
    evento.preventDefault(); // Evita que a página recarregue ao enviar

    if (!email || !senha) {
      setErro('Preencha todos os campos.');
      return;
    }

    setErro('');
    console.log('Dados prontos para enviar ao backend:', { email, senha });
    // Aqui você fará a chamada (fetch ou axios) para sua API de autenticação
  };

  return (
    <div style={{ maxWidth: '350px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>Entrar</h2>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        {erro && <span style={{ color: 'red', fontSize: '14px' }}>{erro}</span>}

        <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
          Acessar
        </button>
      </form>
    </div>
  );
}