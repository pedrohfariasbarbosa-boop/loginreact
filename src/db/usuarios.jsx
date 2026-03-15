import { useState } from "react";

export function useUsuarios() {
  const [usuarios, setUsuarios] = useState([
    {
      user: "Pedro",
      senha: "123"
    }
  ]);

  function adicionarUsuario(novoUsuario) {
    setUsuarios([...usuarios, novoUsuario]);
  }

  return { usuarios, adicionarUsuario };
}