import { useState } from "react";
import { Link } from "react-router-dom";

function LoginPanel({usuarios}) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  return (
    <div className="login-wrapper">
      <div className="painel">
        <h3>Login</h3>

        <h4>Usuário</h4>
        <input
          type="text"
          placeholder="Digite seu usuário"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <h4>Senha</h4>
        <input
          type="password"
          placeholder="Digite sua senha"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />

        <button
          className="btn-login"
          onClick={() => {
            const usuarioEncontrado = usuarios.find(
              (u) => u.user === user && u.senha === pass
            );

            if (usuarioEncontrado) {
              alert("Logado!");
            } else {
              alert("Digite um usuário ou senha válidos!");
            }
          }}
        >
          Entrar
        </button>

        <h4>
          Não tem conta? <Link to="/register">Cadastre-se</Link>
        </h4>
        <h4>
          <Link to="/register">Esqueci minha senha</Link>
        </h4>
      </div>
    </div>
  );
}

export default LoginPanel;