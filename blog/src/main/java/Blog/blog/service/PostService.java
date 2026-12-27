package Blog.blog.service;

import java.util.List;


import Blog.blog.entity.Post;

public interface PostService {
String createPost(Post p);

List<Post> getAllPosts();

Post getPostById(int id);

String updatePost(Post p, int id);

String deletePost(int id);
public List<Post> findByAuthor(String author);
}
