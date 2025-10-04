import { useContext, useState } from "react";
import { login } from "../../authContext/apiCalls";
import { AuthContext } from "../../authContext/AuthContext";
import { Link } from "react-router-dom";
import Grid from '@material-ui/core/Grid';
import "./login.scss";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const { dispatch } = useContext(AuthContext);

  let usert = useContext(AuthContext).error;

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "" || password === "") {
      setMensaje("Ingrese sus credenciales ...");
    }
    if (email !== "" && password !== "") {
      setMensaje("Validando credenciales ...");
      login({ email, password }, dispatch);
    }
  };

  const items = [
    { text: "Texto 1", img1: "https://via.placeholder.com/20", img2: "https://via.placeholder.com/20" },
    { text: "Texto 2", img1: "https://via.placeholder.com/20", img2: "https://via.placeholder.com/20" },
    { text: "Texto 3", img1: "https://via.placeholder.com/20", img2: "https://via.placeholder.com/20" },
    { text: "Texto 4", img1: "https://via.placeholder.com/20", img2: "https://via.placeholder.com/20" }
  ];

  return (
    <div className="logint">
      <div className="top">
        <div className="wrapper">
          <img
            className="logo"
            src="https://middleware.one.com.ec/media/images/category/Icono-512x512_5cD99sl.png"
            alt=""
          />
        </div>
      </div>
      <div className="container">
        <form>
          <h1>Iniciar Sesión</h1>
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="loginButton" onClick={handleLogin}>
            Ingresar
          </button>
          
          <span>
            <Link to="/recuperar"><b>Recuperar cuenta.</b></Link>
          </span>
          <span>
            <Link to="/delete"><b>Eliminar cuenta.</b></Link>
          </span>
          <span>{usert}</span>
        </form>

        
      </div>
    </div>
  );
}
