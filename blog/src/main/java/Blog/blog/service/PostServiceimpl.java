package Blog.blog.service;

import java.util.List;

import org.springframework.stereotype.Service;

import Blog.blog.entity.Post;
import Blog.blog.repository.PostRepository;
@Service
public class PostServiceimpl implements PostService {
    private PostRepository postrepository;

    public PostServiceimpl(PostRepository postrepository) {
        this.postrepository = postrepository;
    }

    public String createPost(Post p) {
        postrepository.save(p);
        return "Post created successfully";
    }

    public List<Post> getAllPosts() {
        return postrepository.findAll();
    }

    public Post getPostById(int id) {
        return postrepository.findById(id).orElse(null);
    }

    public String updatePost(Post p, int id) {
        Post existingPost = postrepository.findById(id).orElse(null);
        if (existingPost != null) {
            existingPost.setTitle(p.getTitle());
            existingPost.setAuthor(p.getAuthor());
            existingPost.setDescription(p.getDescription());
            postrepository.save(existingPost);
            return "Post updated successfully";
        }
        return "Post not found";
    }

    public String deletePost(int id) {
        Post existingPost = postrepository.findById(id).orElse(null);
        if (existingPost != null) {
            postrepository.delete(existingPost);
            return "Post deleted successfully";
        }
        return "Post not found";
    }
    public List<Post>findByAuthor(String author){
         return postrepository.findByAuthor(author);
    }
}
