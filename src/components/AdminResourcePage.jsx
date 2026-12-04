import React, { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api, recordId, resourceDefinitions } from "../api";

const emptyForm = (fields) => Object.fromEntries(fields.filter((field) => !field.createOnly).map((field) => [field.name, ""]));
const displayValue = (value) => {
  if (!value) return "—";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) return new Date(value).toLocaleDateString();
  return String(value);
};

export default function AdminResourcePage() {
  const { resource } = useParams();
  const definition = resourceDefinitions[resource];
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState(() => definition ? emptyForm(definition.fields) : {});
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadRecords = useCallback(async () => {
    if (!definition) return;
    setLoading(true);
    setError("");
    try {
      const data = await api.list(resource);
      setRecords(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [definition, resource]);

  useEffect(() => {
    setForm(definition ? emptyForm(definition.fields) : {});
    setEditingId(null);
    setNotice("");
    loadRecords();
  }, [definition, loadRecords]);

  if (!definition) return <section className="section"><div className="container"><h1>Collection not found</h1><Link to="/admin">Back to dashboard</Link></div></section>;

  const beginEdit = (record) => {
    const values = emptyForm(definition.fields);
    definition.fields.filter((field) => !field.createOnly).forEach(({ name, type }) => {
      let value = record[name] ?? "";
      if (type === "date" && value) value = new Date(value).toISOString().slice(0, 10);
      values[name] = value;
    });
    setForm(values);
    setEditingId(recordId(record));
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm(definition.fields));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    const payload = { ...form };
    if (resource === "users" && !payload.password) delete payload.password;
    try {
      if (editingId) await api.update(resource, editingId, payload);
      else await api.create(resource, payload);
      setNotice(`${definition.label.slice(0, -1)} ${editingId ? "updated" : "created"} successfully.`);
      cancelEdit();
      await loadRecords();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (record) => {
    const label = record.title || `${record.firstName || ""} ${record.lastName || ""}`.trim() || record.email || definition.label.slice(0, -1).toLowerCase();
    if (!window.confirm(`Delete “${label}”? This cannot be undone.`)) return;
    setError("");
    setNotice("");
    try {
      await api.remove(resource, recordId(record));
      if (editingId === recordId(record)) cancelEdit();
      setNotice(`${definition.label.slice(0, -1)} deleted successfully.`);
      await loadRecords();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <section className="section admin-section">
      <div className="container">
        <Link className="admin-back-link" to="/admin">← Admin dashboard</Link>
        <p className="eyebrow">ADMIN · {definition.label.toUpperCase()}</p>
        <h1>Manage {definition.label}</h1>
        <div className="admin-management-grid">
          <form className="admin-form" onSubmit={handleSubmit}>
            <h2>{editingId ? "Edit entry" : `Add ${definition.label.slice(0, -1).toLowerCase()}`}</h2>
            {definition.fields.filter((field) => !field.createOnly || !editingId).map((field) => (
              <label className="admin-field" key={field.name}>
                <span>{field.label}{field.required && !field.createOnly ? " *" : ""}{field.createOnly && !editingId ? " *" : ""}</span>
                {field.type === "textarea" ? (
                  <textarea name={field.name} rows="4" required={field.required && (!field.createOnly || !editingId)} value={form[field.name] || ""} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} />
                ) : (
                  <input name={field.name} type={field.type || "text"} required={field.required && (!field.createOnly || !editingId)} placeholder={field.placeholder || ""} value={form[field.name] || ""} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} />
                )}
                {field.help && <small>{field.help}</small>}
              </label>
            ))}
            {error && <p className="admin-message error-message" role="alert">{error}</p>}
            {notice && <p className="admin-message success-message" role="status">{notice}</p>}
            <div className="admin-form-actions">
              <button className="button primary-button" type="submit" disabled={saving}>{saving ? "Saving…" : editingId ? "Save changes" : "Create entry"}</button>
              {editingId && <button className="button secondary-button" type="button" onClick={cancelEdit}>Cancel</button>}
            </div>
          </form>

          <div className="admin-records">
            <h2>Existing {definition.label.toLowerCase()} <span className="record-count">{records.length}</span></h2>
            {loading ? <p>Loading records…</p> : error && records.length === 0 ? <p>Records could not be loaded. Check the API connection and try again.</p> : records.length === 0 ? <p>No records yet. Use the form to add one.</p> : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead><tr>{definition.columns.map((column) => <th key={column}>{column.replace(/([A-Z])/g, " $1")}</th>)}<th>Actions</th></tr></thead>
                  <tbody>{records.map((record) => (
                    <tr key={recordId(record)}>
                      {definition.columns.map((column) => <td key={column}>{displayValue(record[column])}</td>)}
                      <td><div className="row-actions"><button type="button" onClick={() => beginEdit(record)}>Edit</button><button type="button" className="delete-action" onClick={() => handleDelete(record)}>Delete</button></div></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
