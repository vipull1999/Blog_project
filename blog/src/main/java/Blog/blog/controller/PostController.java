package Blog.blog.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import org.springframework.web.bind.annotation.RestController;

import Blog.blog.entity.Post;
import Blog.blog.service.PostServiceimpl;

@RestController
@RequestMapping("posts")
public class PostController {
    private PostServiceimpl postserviceimpl;

    public PostController(PostServiceimpl postserviceimpl) {
        this.postserviceimpl = postserviceimpl;
    }
    @PostMapping("/createpost")
    public String createPost(@RequestBody Post p) {
        return postserviceimpl.createPost(p);
    }
    @GetMapping("/getallposts")
    public List<Post> getAllPosts() {
        return postserviceimpl.getAllPosts();
    }
    @GetMapping("/getpostbyid/{id}")
    public Post getPostById(@PathVariable int id) {
        return postserviceimpl.getPostById(id);
    }
    @PutMapping("/updatepost/{id}")
    public String updatePost(@RequestBody Post p, @PathVariable int id) {
        return postserviceimpl.updatePost(p, id);
    }
    @DeleteMapping("/deletepost")
    public String deletePost(@RequestParam int id) {
        return postserviceimpl.deletePost(id);
    }   
    @GetMapping("/getbyauthor")
    public List<Post> findByAuthor(@RequestParam String author){
        return postserviceimpl.findByAuthor(author);
    }

}
