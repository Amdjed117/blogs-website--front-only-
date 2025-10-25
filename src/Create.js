import { useState } from "react";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

const Create = () => {
const [title,setTitle]= useState('');
const [body,setBody]= useState('');
const [author,setAuthor]= useState('amdjed');
const history = useHistory();

const handleSubmit = (e) => {
    e.preventDefault();
    const blog = {title , body , author};
    fetch('http://localhost:8000/blogs/',{
       method : 'POST',
       headers : {"Content-Type": "application/json" },
       body : JSON.stringify(blog)
    }).then(()=>{ console.log('new blog added');
        history.push('/')
    })}
    return ( 
    <div className="create">
        <h1>Add New Blog</h1>
        <form onSubmit={handleSubmit}>
            <label>Blog Title :</label>
            <input
            type="text"
            required
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            />
            <label>Blog Body :</label>
            <textarea
            required
            value={body}
            onChange={(e)=>setBody(e.target.value)}
            />
            <label>Blog Author :</label>
            <select
            required
            value={author}
            onChange={(e)=>setAuthor(e.target.value)}
            > 
            
             <option value="amdjed">amdjed</option>
             <option value="azouz">azouz</option>

            </select>
            <button>Add blog</button>
        </form>
    </div>    
     );
}
 
export default Create;