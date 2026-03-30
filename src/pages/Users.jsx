import useUsers from "../hooks/useUsers";

function Users() {
  const { data: users = [], isLoading, isError, error } = useUsers();

  if (isLoading) {
    return <div className="simple-page-card">Loading users...</div>;
  }

  if (isError) {
    return (
      <div className="simple-page-card">
        Error: {error?.message || "Failed to fetch users"}
      </div>
    );
  }

  return (
    <div className="users-page">
      <div className="simple-page-card">
        <div className="page-header">
          <h2>Users Page</h2>
          <p>Total users: {users.length}</p>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td className="name-cell">{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span
                        className={
                          user.role?.toLowerCase() === "admin"
                            ? "status-badge active-status"
                            : "status-badge draft-status"
                        }
                      >
                        {user.role}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="empty-message">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
      </div>
    </div>
  );
}

export default Users;
