import { Link } from 'react-router-dom';

function PostCard({ post, onDelete }) {
    return (
        <div style={styles.card}>
            <h2>{post.title}</h2>

            <p style={styles.meta}>
                By {post.author}
            </p>

            <p>{post.description}</p>

            <div style={styles.actions}>
                <Link to={`/edit/${post.id}`} style={styles.editBtn}>
                    Edit
                </Link>

                <button
                    onClick={() => onDelete(post.id)}
                    style={styles.deleteBtn}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

const styles = {
    card: {
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: '20px',
    },
    meta: {
        color: '#64748b',
        fontSize: '14px',
        margin: '8px 0',
    },
    actions: {
        marginTop: '15px',
        display: 'flex',
        gap: '10px',
    },
    editBtn: {
        backgroundColor: '#3b82f6',
        color: 'white',
        padding: '6px 14px',
        borderRadius: '6px',
        textDecoration: 'none',
    },
    deleteBtn: {
        backgroundColor: '#ef4444',
        color: 'white',
        border: 'none',
        padding: '6px 14px',
        borderRadius: '6px',
        cursor: 'pointer',
    },
};

export default PostCard;