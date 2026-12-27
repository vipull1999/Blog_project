import { useEffect, useState } from 'react';
import api from '../api/axios.js';
import PostCard from '../components/PostCard';
function Home() {

    const [posts, setPosts] = useState([]);

    const fetchPosts = async () => {
        try {
            const res = await api.get('/posts/getallposts');
            setPosts(res.data);
        } catch (err) {
            console.error('Error fetching posts:', err);
        }
    };

    useEffect(() => {
        let isMounted = true;

        const loadPosts = async () => {
            try {
                const res = await api.get('/posts/getallposts');
                if (isMounted) {
                    setPosts(res.data);
                }
            } catch (err) {
                console.error('Error fetching posts:', err);
            }
        };

        loadPosts();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleDelete = async (id) => {

        if (!window.confirm('Are you sure you want to delete this post?')) {
            return;
        }

        try {
            await api.delete('/posts/deletepost', {
                params: { id: id }
            });

            fetchPosts();

        } catch (err) {
            alert('Failed to delete post');
            console.error(err);
        }
    };

    return (
        <div style={{
            maxWidth: '800px',
            margin: '30px auto',
            padding: '0 20px'
        }}>

            <h1 style={{ marginBottom: '20px' }}>
                All Blog Posts
            </h1>

            {posts.length === 0 ? (
                <p>No posts yet. Create your first post!</p>
            ) : (
                posts.map((post) => (
                    <PostCard
                        key={post.id}
                        post={post}
                        onDelete={handleDelete}
                    />
                ))
            )}

        </div>
    );
}

export default Home;
