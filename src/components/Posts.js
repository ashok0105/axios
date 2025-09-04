import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';

function Posts() {
    const [post, setPosts] = useState([]);

    // to add new data
    const[newUserId, setNewUserId] = useState();
    const[newId, setNewId] = useState();
    const[newTitle, setNewTitle] = useState("");
    const[newBody, setNewBody] = useState("");
   
        useEffect(() =>{
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then((response)=> response.json())
        .then((data)=> setPosts(data))
    },[])

    function addPost(){
        const userId = newUserId.trim();
        const id = newId.trim();
        const title = newTitle.trim();
        const body = newBody.trim();
       
        if(userId && id && title && body){
            fetch('https://jsonplaceholder.typicode.com/posts',
                {
                    method:"POST",
                    body:JSON.stringify(
                        {
                            userId,
                            id,
                            title,
                            body,
                           
                        }
                    ),
                    headers:{"Content-Type":"application/json; charset=utf-8"}
                }
            )
            .then((response) => response.json())
            .then((data) => {setPosts([...post, data]);
                alert("User Added Successfully!");
            })
        }
    }
  return (
   <table className='table'>
    <thead>
        <tr>
            <th>UserId</th>
             <th>Id</th>
              <th>Title</th>
               <th>Body</th>
               
        </tr>
    </thead>
    <tbody>
        {post.map((posts)=>
        <tr key={posts.id}>
            <td>{posts.userId}</td>
            <td>{posts.id}</td>
             <td>{posts.title}</td>
              <td>{posts.body}</td>
               <td>
                <Button variant='primary'>Edit</Button>
                <Button variant='success'>Delete</Button>
               </td>
        </tr>
        )}
    </tbody>
    <tfoot>
        <tr>
           
            <td><input type='text' placeholder='enter userid' value={newUserId} onChange={(e)=> setNewUserId(e.target.value)}/></td>
            <td><input type='ID' placeholder='enter Id' value={newId} onChange={(e)=> setNewId(e.target.value)}/></td>
            <td><input type='title' placeholder='enter Title' value={newTitle} onChange={(e)=> setNewTitle(e.target.value)}/></td>
            <td><input type='body' placeholder='enter Body' value={newBody} onChange={(e)=> setNewBody(e.target.value)}/></td>
           
            <td><Button variant='success' onClick={addPost}>Add Post</Button></td>
        </tr>
    </tfoot>
   </table>
  )
}

export default Posts;
