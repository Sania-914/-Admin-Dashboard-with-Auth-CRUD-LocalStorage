function Users() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Users List</h1>

      <div className="bg-white shadow rounded p-5">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Role</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-2">Ali Khan</td>
              <td className="p-2">ali@example.com</td>
              <td className="p-2">Admin</td>
            </tr>

            <tr>
              <td className="p-2">Sara Ahmed</td>
              <td className="p-2">sara@example.com</td>
              <td className="p-2">Editor</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;