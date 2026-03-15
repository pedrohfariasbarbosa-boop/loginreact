import RegisterPanel from "../components/RegisterPanel"
import {useUsuarios} from '../db/usuarios'
import '../components/components.css'

function Register() {
    const { usuarios, adicionarUsuario } = useUsuarios();
    return (
        <div>
            <RegisterPanel usuarios={usuarios} adicionarUsuario={adicionarUsuario}/>
        </div>
    )
}

export default Register