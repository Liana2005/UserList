function UserList({ users,onDelete }) {
  return (
    <div>
      {users.map(user => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <button  onClick={() => onDelete(user.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
export default UserList;