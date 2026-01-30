import React, { useEffect, useState } from 'react';

const UserComponent = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [count, setCount] = useState(0);
  
 useEffect(() => {
    setCount(users.length);
  },[users])
  useEffect(() => {
    if(count === 3){
        alert("3 users added")
      }
  },[count])
//   const checkDuplicateUser = (name) =>{
//     const resultarr = users.filter(user => user.name === name);
//     return resultarr.length>0 ? true : false;
//   }

const checkDuplicateUser = (name, id=null) =>{
    const resultarrIndex = users.findIndex(user => user.name === name && user.id !== id)
    return resultarrIndex>=0 ? true : false; 
}
  // Create or Update
  const handleSubmit = () => {
    
    // e.preventDefault();
    //event bubbling event deligation event propagation
    if (editingId) {
      // Update user
      
      if(checkDuplicateUser(name, editingId)){
        alert("User already existed");
      }
      else{
        setUsers(   
        users.map(user => 
          user.id === editingId ? { ...user, name, email } : user
        )
      );
      setEditingId(null);
      setName('');
      setEmail('');
      }
      
    } else {
      // Add user
      if(checkDuplicateUser(name)){
        alert("User already existed");
      }
      else{
        const newUser = { id: Date.now(), name, email };
      setUsers([...users, newUser]);
    //   setCount(count => count+1)
    //   setCount(count => count+1) // latest value should come
    //   setCount(count+1)
    //   setCount(count+1) // because of async latest value should not come
    }
    setName('');
    setEmail('');
      }
      
  };

  // Edit
  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditingId(user.id);
  };

  // Delete
  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
    setName('');
    setEmail('');
    // setCount(count-1);
  };

  return (
    <div>
      <h2>User CRUD App</h2>
      <h4>Total users-{count}</h4>
      <form >
        <input
          type="text"   
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          
        />
        <button type="button" onClick={() => handleSubmit()}>{editingId ? "Update" : "Add"}</button>
      </form>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} ({user.email})
            <button onClick={() => handleEdit(user)}>Edit</button>
            <button onClick={() => handleDelete(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserComponent;
