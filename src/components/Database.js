import Button from 'react-bootstrap/Button';
//import './App.css';
//import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
import { prev } from 'react-bootstrap/esm/PageItem';

function Database() {
  //create a state
  const[users, setUsers] = useState([]);
  //to add new data

  const[newName, setNewName]= useState(" ");
    //const[newEmail, setNewEmail]= useState(" ");
      //const[newWebsite, setNewWebsite]= useState(" ");
      const[newAge, setNewAge]= useState("");
        //const[newAddress, setNewAddress]= useState(" ");
        // const[newStreet, setNewStreet]= useState(" ");
         const[newCity, setNewCity] = useState(" ");

        // To edit
        const[editingId, setEditingId]= useState(null);



  //create a useeffect
  useEffect(() =>{
    fetch('http://localhost:3001/users')
    .then((response)=> response.json())
    .then((data) => setUsers(data))
  }, []    
  )

  function addUser(){
    const name = newName.trim();
     //const email = newEmail.trim();
      //const website = newWebsite.trim();
       //const address = newAddress.trim();
      //  const street = newStreet.trim();
      const age = newAge;
       const city = newCity.trim();
       

       if(name && age && city ){
        //  const address = { street, city }; 
        fetch('http://localhost:3001/users',
            {
                method: "POST",
                body:JSON.stringify(
                    {
                        name,
                        age,
                        city,
                        //address
                    }),
                    headers:{
                        "Content-Type":"application/json; charset=utf-8"
                    }
            }
        )
        .then((response) => response.json())
        .then((data) => {setUsers([...users, data]);
            alert("User Added Successfully!");
            setNewName("");
           // setNewEmail("");
            //setNewWebsite("");
            setNewAge("");
             setNewCity("");

        }
    )
       }
  }

  //fill form values of edit ID
  function startEdit(user){
    setEditingId(user.id);
    setNewName(user.name || "");
    //setNewEmail(user.email || "");
    //setNewWebsite(user.website || "");
    setNewAge(user.age || "");
    setNewCity(user.city || "");
  }

  //update(put)
  function updateUser(){
    const name = newName.trim();
    const age = newAge;
    const city = newCity.trim();
    //const email = newEmail.trim();
    //const website = newWebsite.trim();

    if(!editingId || !name || !age || !city)
      return;
    fetch(`http://localhost:3001/users/${editingId}`,
      {
        method:"PUT",
        headers:{"Content-Type":"application/json; charset=utf-8"},
        body:JSON.stringify({name, age, city})
      })
      .then((response) => response.json())
      .then((updated) => {
        setUsers((prev) => 
        prev.map((u) =>
          u.id === editingId?
        {
          ...u,
          name,
          age,
          city
        }
        : u
      )
        );
        alert("User Updated Successfuly!");
        cancelEdit();
      })
      .catch(() => alert("Update Failed"));
  }

  //cancel Edit Mode
  function cancelEdit(){
    setNewName("");
    setNewAge("");
    setNewCity("");
    //setNewEmail("");
    //setNewWebsite("");
    setEditingId(null);
  }
  //Delete Function\
  function deleteUser(id){
    if(!window.confirm("Do you want to delete?")) return;
      fetch(`http://localhost:3001/users/${id}`,{method: "DELETE"})
        .then(()=>{
  setUsers((prev) => prev.filter((u) => u.id !== id));
  alert("User Deleted Successfully!")
}) .catch(() => alert("User Delete Failed!"))
  }
  return (
   <table className='table'>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
        <th>City</th>
        {/* <th>Address(street,city)</th> */}
        <th>Action</th>  
      </tr>
    </thead>
    <tbody>
      {users.map((user)=>
      <tr key={user.id}>
        <td>{user.id}</td>
         <td>{user.name}</td>
          <td>{user.age}</td>
           <td>{user.city}</td>
           {/* <td>{user.address.street}, {user.address.city}</td> */}
            <td>
              <Button variant='primary' onClick={()=> startEdit(user)}>Edit</Button>
              <Button variant='danger' onClick={()=> deleteUser(user.id)}>Delete</Button>
            </td>
      </tr>
      )}
      
    </tbody>
    <tfoot> 
        <tr>
            <td></td>
            <td><input type='text' placeholder='Enter Name' value={newName} onChange={(e)=>setNewName(e.target.value)}/></td>
            <td><input type='number' placeholder='Enter age' value={newAge} onChange={(e)=>setNewAge(e.target.value)}/></td>
            <td><input type='text' placeholder='Enter city' value={newCity} onChange={(e)=>setNewCity(e.target.value)}/></td>
            {/* <td ><input type='text' placeholder='Enter street' value={newStreet} onChange={(e)=>setNewStreet(e.target.value)} />   
            <input type='text' placeholder='Enter city' value={newCity} onChange={(e)=>setNewCity(e.target.value)}/>
            </td> */}
           
            <td>
              {editingId? (
                <>
                <Button variant='warning' onClick={updateUser}>Update user</Button>
                <Button variant='danger' onClick={cancelEdit}>Cancel</Button>
                </>
              ):(
                <Button variant='success' onClick={addUser}>Add User</Button>
              )}
            </td>
        </tr>
    </tfoot>
   </table>
  );
}

export default Database;
