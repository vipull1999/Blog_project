import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav style={styles.nav}>
            <Link to="/" style={styles.logo}>
                My Blog
            </Link>

            <Link to="/create" style={styles.link}>
                Create Post
            </Link>
        </nav>
    );
}

const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 30px',
        backgroundColor: '#1e293b',
        color: 'white',
    },
    logo: {
        fontSize: '22px',
        fontWeight: 'bold',
        color: 'white',
        textDecoration: 'none',
    },
    link: {
        color: 'white',
        textDecoration: 'none',
        backgroundColor: '#3b82f6',
        padding: '8px 16px',
        borderRadius: '6px',
    },
};

export default Navbar;