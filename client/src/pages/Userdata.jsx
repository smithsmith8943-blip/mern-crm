import { useEffect, useState } from "react";
import api from "../api";

const empty = { name: "", email: "", phone: "", company: "" };

export default function Userdata() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const { data } = await api.get("/customers");
      setCustomers(data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load customers");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email";
    if (!/^\d{10}$/.test(form.phone)) err.phone = "Phone must be 10 digits";
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      if (editId) await api.put(`/customers/${editId}`, form);
      else await api.post("/customers", form);
      setForm(empty);
      setEditId(null);
      setMessage("");
      load();
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (c) => {
    setEditId(c._id);
    setForm({ name: c.name, email: c.email, phone: c.phone, company: c.company || "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer?")) return;
    try {
      await api.delete(`/customers/${id}`);
      load();
    } catch (error) {
      setMessage(error.response?.data?.message || "Delete failed");
    }
  };

  const fields = [
    { name: "name", placeholder: "Name" },
    { name: "email", placeholder: "Email" },
    { name: "phone", placeholder: "Phone (10 digits)" },
    { name: "company", placeholder: "Company (optional)" },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Customers</h2>
      {message && <p className="text-red-600 mb-2">{message}</p>}

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow grid gap-3 sm:grid-cols-2 mb-6">
        {fields.map((f) => (
          <div key={f.name}>
            <input name={f.name} placeholder={f.placeholder} value={form[f.name]}
              onChange={handleChange} className="w-full border rounded p-2" />
            {errors[f.name] && <p className="text-red-500 text-xs">{errors[f.name]}</p>}
          </div>
        ))}
        <div className="sm:col-span-2 flex gap-2">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
            {editId ? "Update Customer" : "Add Customer"}
          </button>
          {editId && (
            <button type="button" onClick={() => { setEditId(null); setForm(empty); setErrors({}); }}
              className="bg-gray-300 px-4 py-2 rounded">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid gap-3 sm:grid-cols-2">
        {customers.length === 0 && <p className="text-gray-500">No customers yet.</p>}
        {customers.map((c) => (
          <div key={c._id} className="bg-white p-4 rounded shadow">
            <p className="font-semibold">{c.name}</p>
            <p className="text-sm text-gray-600">{c.email}</p>
            <p className="text-sm text-gray-600">{c.phone}</p>
            {c.company && <p className="text-sm text-gray-600">{c.company}</p>}
            <div className="mt-3 flex gap-2">
              <button onClick={() => handleEdit(c)} className="bg-yellow-400 px-3 py-1 rounded text-sm">
                Edit
              </button>
              <button onClick={() => handleDelete(c._id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}