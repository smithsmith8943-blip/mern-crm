import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email";
    if (form.password.length < 6) err.password = "Password must be at least 6 characters";
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      const { data } = await api.post("/users/register", form);
      localStorage.setItem("token", data.token);
      navigate("/customers");
    } catch (error) {
      setServerError(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow w-full max-w-sm space-y-3">
        <h2 className="text-2xl font-bold text-center">Register</h2>
        {serverError && <p className="text-red-600 text-sm">{serverError}</p>}

        <div>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange}
            className="w-full border rounded p-2" />
          {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
        </div>
        <div>
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange}
            className="w-full border rounded p-2" />
          {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
        </div>
        <div>
          <input name="password" type="password" placeholder="Password" value={form.password}
            onChange={handleChange} className="w-full border rounded p-2" />
          {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}
        </div>

        <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">
          Register
        </button>
        <p className="text-sm text-center">
          Have an account? <Link to="/login" className="text-indigo-600">Login</Link>
        </p>
      </form>
    </div>
  );
}