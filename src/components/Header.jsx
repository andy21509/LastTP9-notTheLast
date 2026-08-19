import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="header">
            <h1>Nya explobruh😂😂😂💕💕💕😘(❁´◡`❁)</h1>
            <nav>
                <Link to="/">Inicio</Link>
                <Link to="/favorites">Favoritos</Link>
            </nav>
        </header>
    );
}

export default Header;