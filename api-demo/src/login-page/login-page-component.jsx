import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
const LoginPageComponent = () => {
  const [data, setData] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
  });
  const changeEvent = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  async function fetchAllDetails() {
    try {
      const data = await axios.get("http://localhost:29000/userDetails");
      // console.log("Data is:", data);
      if (data.data.success) {
        setData(data.data.data);
      }
    } catch (e) {
      toast.error("I have got few issues over here");
    }
  }
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:29000/createUser", {
        email: formData.email,
        name: formData.name,
        age: formData.age,
      });

      if (response.data?.success) {
        toast.success("successfully created");
      } else {
        toast.error("Issue");
      }
    } catch (error) {
      toast.error("Issue");
    }
    // console.log("I am getting issues over ");
    // toast.success("successfully created");
  }
  async function handleDelete(userId) {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      const response = await axios.delete(
        `http://localhost:29000/deleteUser/${userId}`,
      );

      if (response.data?.success === false) {
        toast.error(response.data.message || "Unable to delete user");
        return;
      }

      setData((users) => users.filter((user) => user._id !== userId));
      toast.success("User deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete user");
    }
  }
  const clickedThing = (index) => {
    toast.success(`successfully created ${index}`);
  };
  useEffect(() => {
    fetchAllDetails();
  }, []);

  return (
    <div>
      <h2>Login page component</h2>
      <form onSubmit={handleSubmit}>
        <label>Email:</label>
        <input type="email" name="email" onChange={changeEvent} />
        <label>Name:</label>
        <input type="text" name="name" onChange={changeEvent} />
        <label>Number:</label>
        <input type="number" name="age" onChange={changeEvent} />
        <button type="submit">Submit</button>
      </form>
      <h1>Datas</h1>
      <button type="button" onClick={() => setShowAll((visible) => !visible)}>
        {showAll ? "Hide" : "Show"}
      </button>
      {data?.map((item) => {
        return (
          <div key={item._id}>
            <p>Name: {item.name}</p>
            {showAll && (
              <>
                <p>Email: {item.email}</p>
                <p>Age: {item.age}</p>
                <p>ID: {item._id}</p>
              </>
            )}
            <button type="button" onClick={() => handleDelete(item._id)}>
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
};
export default LoginPageComponent;
