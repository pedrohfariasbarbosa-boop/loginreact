import LoginPanel from "../components/LoginPanel"
import {useUsuarios} from '../db/usuarios'
import '../components/components.css'


function Login() {

    const { usuarios, adicionarUsuario } = useUsuarios();
    return (
        <div>
            <LoginPanel usuarios={usuarios}/>
        </div>
    )
}

export default Login