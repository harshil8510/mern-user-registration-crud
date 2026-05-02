import React from "react";
import "./UserTable.css";

function UserTable({ users, handleEdit, handleDelete }) {
  return (
    <div className="table-container">
      <h2>User List</h2>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Image</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Gender</th>
            <th>Hobbies</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>
                  {user.image && (
                    <img
                      src={`http://127.0.0.1:8000/uploads/${user.image}`}
                      alt="user"
                      className="table-image"
                    />
                  )}
                </td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.city}</td>
                <td>{user.gender}</td>
                <td>{user.hobbies?.join(", ")}</td>
                <td>{user.address}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">No Data Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;