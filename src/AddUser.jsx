import { useState } from "react";

function AddUser({onAdd}){
    const [name,setName] = useState("");
    const [error,setError] = useState("");
    function handleSubmit(e){
        e.preventDefault();
        if(name.trim() === ""){
            setError("please write somthing");
            return;
        }
        onAdd(name);
        setName("");
        setError("");
    }

         return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button type="submit">Add</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );

    

}
export default AddUser