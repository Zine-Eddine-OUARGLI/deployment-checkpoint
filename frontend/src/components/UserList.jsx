// frontend/src/UserList.jsx
export default function UserList({ users }) {
  if (!users.length) {
    return <p className="text-gray-500">No users found.</p>;
  }

  return (
    <div className="grid gap-4 w-full max-w-3xl">
      {users.map((user) => (
        <div
          key={user._id}
          className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center hover:shadow-lg transition"
        >
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-gray-500 text-sm">Age: {user.age}</p>
          </div>
          <div>{/* You can later add Edit/Delete buttons here */}</div>
        </div>
      ))}
    </div>
  );
}
