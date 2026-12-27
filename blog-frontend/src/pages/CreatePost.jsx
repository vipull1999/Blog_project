import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function CreatePost() {

    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [description, setDescription] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post('/posts/createpost', {
                title,
                author,
                description
            });

            alert('Post created successfully!');
            navigate('/');

        } catch (err) {
            console.error('Error creating post:', err);
            alert('Failed to create post');
        }
    };

    return (
        <div style={styles.container}>

            <h2>Create New Post</h2>

            <form onSubmit={handleSubmit} style={styles.form}>

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={styles.input}
                    required
                />

                <input
                    type="text"
                    placeholder="Author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    style={styles.input}
                    required
                />

                <textarea
                    placeholder="Write your description here..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    style={styles.textarea}
                    rows="8"
                    required
                />

                <button type="submit" style={styles.button}>
                    Create Post
                </button>

            </form>
        </div>
    );
}

const styles = {
    container: {
        maxWidth: '600px',
        margin: '40px auto',
        padding: '0 20px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        marginTop: '20px',
    },
    input: {
        padding: '12px',
        borderRadius: '6px',
        border: '1px solid #cbd5e1',
        fontSize: '16px',
    },
    textarea: {
        padding: '12px',
        borderRadius: '6px',
        border: '1px solid #cbd5e1',
        fontSize: '16px',
        resize: 'vertical',
    },
    button: {
        padding: '12px',
        backgroundColor: '#22c55e',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '16px',
        cursor: 'pointer',
    },
};

export default CreatePost;