import { useState } from "react";
import { Link } from "react-router-dom";

function RegisterPanel({usuarios, adicionarUsuario}) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [pass2, setPass2] = useState("");
  return (
    <div className="login-wrapper">
      <div className="painel">
        <h3>Registre-se</h3>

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

        <h4>Confirme sua senha</h4>
        <input
          type="password"
          placeholder="Digite sua senha"
          value={pass2}
          onChange={(e) => setPass2(e.target.value)}
        />

        <button
          className="btn-login"
          onClick={() => {
            if(pass === pass2){
              const usuarioEncontrado = usuarios.find(
                (u) => u.user === user && u.senha === pass
              );

              if (usuarioEncontrado) {
                alert("Usuario e senha já registrados!");
              } else {
                adicionarUsuario({
                  user,
                  pass
                })
                alert("Registrado!");
              }
            } else {
              alert('As duas senhas não se coincidem!')
            }
          }}
        >
          Registrar
        </button>

        <h4>Já tem conta? <Link to="/">Faça login</Link></h4>
      </div>
    </div>
  );
}
export default RegisterPanel