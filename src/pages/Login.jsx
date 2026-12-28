import { Link } from "react-router-dom";

function Login() {
    return (
        <section className="form-page">
            <div className="card">
                <p className="eyebrow">Demo</p>

                <h1>Panel de gestión</h1>

                <p>
                    Explora las funcionalidades CRUD de DevLab
                    sin necesidad de iniciar sesión.
                </p>

                <p>
                    La demostración pública no requiere
                    credenciales reales.
                </p>

                <Link
                    to="/admin"
                    className="button primary"
                >
                    Acceder a la demostración
                </Link>
            </div>
        </section>
    );
}

export default Login;