import { Link } from 'react-router-dom';

const Blogs = (props) => {

    const blogs = props.blogs;

    return (  
    <div className="blog-list">
        <h2>{props.title}</h2>
     {blogs.map((blogs) => (
                <div className="blog-preview" key={blogs.id}>
                    <Link to={`/blogs/${blogs.id}`}>
                    <h2>{blogs.title}</h2>
                    <p>written by {blogs.author}</p>
                    </Link>
                </div>

            ))} 
    </div>

    );
}
 
export default Blogs;
