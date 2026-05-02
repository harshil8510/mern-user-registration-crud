import React, { useState, useEffect } from "react";
import axios from "axios";
import UserTable from "./UserTable";
import Swal from "sweetalert2";

function UserForm() {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [previewImage, setPreviewImage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    city: "",
    gender: "",
    hobbies: [],
    address: "",
    image: null,
  });

  const cities = ["Rajkot", "Ahmedabad", "Surat", "Baroda", "Mumbai"];

  useEffect(() => {
    fetchUsers();
  }, []);

  // Get users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/users/all");
      setUsers(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Checkbox
  const handleHobby = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setFormData({
        ...formData,
        hobbies: [...formData.hobbies, value],
      });
    } else {
      setFormData({
        ...formData,
        hobbies: formData.hobbies.filter((item) => item !== value),
      });
    }
  };

  // File
  const handleFile = (e) => {
    const file = e.target.files[0];

    setFormData({
      ...formData,
      image: file,
    });

    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  // Reset
  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      city: "",
      gender: "",
      hobbies: [],
      address: "",
      image: null,
    });

    setEditId(null);
    setPreviewImage("");
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("city", formData.city);
    data.append("gender", formData.gender);
    data.append("hobbies", formData.hobbies.join(","));
    data.append("address", formData.address);

    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      if (editId) {
        await axios.put(
          `http://127.0.0.1:8000/api/users/update/${editId}`,
          data
        );
        Swal.fire("Updated!", "User updated successfully.", "success");
      } else {
        await axios.post("http://127.0.0.1:8000/api/users/register", data);
        Swal.fire("Success!", "User added successfully.", "success");
      }

      fetchUsers();
      handleReset();
    } catch (error) {
      console.log(error);
      Swal.fire("Error!", "Something went wrong.", "error");
    }
  };

  // Edit
  const handleEdit = (user) => {
    setEditId(user._id);

    setFormData({
      name: user.name,
      email: user.email,
      password: user.password,
      city: user.city,
      gender: user.gender,
      hobbies: user.hobbies || [],
      address: user.address,
      image: null,
    });

    if (user.image) {
      setPreviewImage(`http://127.0.0.1:8000/uploads/${user.image}`);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete User?",
      text: "This data will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#8b5e3c",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Delete",
    });

    if (result.isConfirmed) {
      await axios.delete(`http://127.0.0.1:8000/api/users/delete/${id}`);
      fetchUsers();
      Swal.fire("Deleted!", "User deleted successfully.", "success");
    }
  };

  return (
    <>
      <div className="container">
        <h2>User Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />

          <label>City</label>
          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
          >
            <option value="">Select City</option>
            {cities.map((city, index) => (
              <option key={index} value={city}>
                {city}
              </option>
            ))}
          </select>

          <label>Gender</label>
          <div className="option-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={formData.gender === "Male"}
                onChange={handleChange}
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={formData.gender === "Female"}
                onChange={handleChange}
              />
              Female
            </label>
          </div>

          <label>Hobbies</label>
          <div className="option-group">
            <label>
              <input
                type="checkbox"
                value="Cricket"
                checked={formData.hobbies.includes("Cricket")}
                onChange={handleHobby}
              />
              Cricket
            </label>

            <label>
              <input
                type="checkbox"
                value="Music"
                checked={formData.hobbies.includes("Music")}
                onChange={handleHobby}
              />
              Music
            </label>

            <label>
              <input
                type="checkbox"
                value="Coding"
                checked={formData.hobbies.includes("Coding")}
                onChange={handleHobby}
              />
              Coding
            </label>
          </div>

          <label>Address</label>
          <textarea
            placeholder="Enter Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
          ></textarea>

          <label>Upload Image</label>
          <input type="file" onChange={handleFile} />

          {previewImage && (
            <div className="preview-box">
              <img src={previewImage} alt="Preview" className="preview-image" />
            </div>
          )}

          <div className="button-group">
            <button className="submit-btn" type="submit">
              {editId ? "Update" : "Submit"}
            </button>

            <button
              className="reset-btn"
              type="button"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      <UserTable
        users={users}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </>
  );
}

export default UserForm;