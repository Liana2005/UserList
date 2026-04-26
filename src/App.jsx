import { useState } from "react";
import UserList from "./UserList.jsx"
import AddUser from "./AddUser.jsx";
export default function App(){
  const [users,setUsers] = useState([
  {id:1, name:"Liana"},
  {id:2,name:"Mane"},
  {id:3,name :"Lilit"},
  {id:4,name :"Lyova"},
  {id:5,name:"Grigor"}
])
function handleDelete(id){
  const deleteUser = users.filter(users => users.id !== id);
setUsers(deleteUser);
  
}
  function handleAdd(name) {
    const newUser = {
      id: Date.now(),
      name: name
    };

    setUsers([...users, newUser]);
  }

  return (<>
    <AddUser onAdd = {handleAdd}/>
    <UserList users = {users} onDelete = {handleDelete} />
    </>)
}