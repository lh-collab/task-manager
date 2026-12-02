// Composant Header : affiche le nom de l'application et le menu de navigation

function Header() {
    return (
        <header>
                <h1>Task Manager</h1>
            <nav>
                <a href="#">Accueil</a> | <a href="#">Tâches</a> | <a href="#">À propos</a>
            </nav>
        </header>
    );
}
export default Header;