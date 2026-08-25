import { Link } from "react-router-dom";

import "./Header.css";

function Header() {
    return (
        <header className="header">
            <h1>Explorador de Animes</h1>
            <nav>
                <Link className="link" to="/">Inicio</Link>
                <Link className="link" to="/favorites">Favoritos</Link>
            </nav>
        </header>
    );
}

export default Header;