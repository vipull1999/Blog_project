import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

function EditPost() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [description, setDescription] = useState('');

    // Existing post ka data fetch karna
    useEffect(() => {

        api.get(`/posts/getpostbyid/${id}`)
            .then((res) => {
                setTitle(res.data.title);
                setAuthor(res.data.author);
                setDescription(res.data.description);
            })
            .catch((err) => {
                console.error('Error fetching post:', err);
                alert('Post not found');
                navigate('/');
            });

    }, [id, navigate]);

    // Updated data submit karna
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.put(`/posts/updatepost/${id}`, {
                title,
                author,
                description
            });

            alert('Post updated successfully!');
            navigate('/');

        } catch (err) {
            console.error('Error updating post:', err);
            alert('Failed to update post');
        }
    };

    return (
        <div style={styles.container}>

            <h2>Edit Post</h2>

            <form onSubmit={handleSubmit} style={styles.form}>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Title"
                    style={styles.input}
                    required
                />

                <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Author"
                    style={styles.input}
                    required
                />

                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Description"
                    rows="8"
                    style={styles.input}
                    required
                />

                <button type="submit" style={styles.button}>
                    Update Post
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
    button: {
        padding: '12px',
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '16px',
        cursor: 'pointer',
    },
};

export default EditPost;