import { useState } from "react";
import axios from "axios";

function CustomerForm({ onCustomerAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      alert("All fields are required");
      return;
    }

    try {
      await axios.post("http://localhost:5000/customers", formData);

      setFormData({
        name: "",
        email: "",
        phone: "",
      });

      onCustomerAdded();
    } catch (error) {
      console.error("Error adding customer:", error);
    }
  };

  return (
    <div className="form-container">
      <form className="customer-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Enter Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default CustomerForm;