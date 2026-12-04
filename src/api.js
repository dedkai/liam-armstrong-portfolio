const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000/api").replace(/\/$/, "");

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers },
    });
  } catch {
    throw new Error(`Could not connect to the API at ${API_BASE_URL}. Check that the backend is running and VITE_API_URL is configured.`);
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success === false) {
    throw new Error(result.message || `Request failed (${response.status}).`);
  }
  return result.data;
}

export const api = {
  list: (resource) => request(`/${resource}`),
  create: (resource, payload) => request(`/${resource}`, { method: "POST", body: JSON.stringify(payload) }),
  update: (resource, id, payload) => request(`/${resource}/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (resource, id) => request(`/${resource}/${id}`, { method: "DELETE" }),
};

export const resourceDefinitions = {
  users: {
    label: "Users",
    fields: [
      { name: "firstName", label: "First name", required: true },
      { name: "lastName", label: "Last name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "username", label: "Username" },
      { name: "role", label: "Role", placeholder: "user" },
      { name: "password", label: "Password", type: "password", required: true, createOnly: true, help: "Required when creating a user; existing passwords are never displayed." },
    ],
    columns: ["firstName", "lastName", "email", "username", "role"],
  },
  projects: {
    label: "Projects",
    fields: [
      { name: "title", label: "Title", required: true },
      { name: "completion", label: "Completion date", type: "date", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
      { name: "image", label: "Image URL" },
    ],
    columns: ["title", "completion", "description"],
  },
  services: {
    label: "Services",
    fields: [
      { name: "title", label: "Title", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
    ],
    columns: ["title", "description"],
  },
  references: {
    label: "References",
    fields: [
      { name: "firstName", label: "First name", required: true },
      { name: "lastName", label: "Last name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "company", label: "Company" },
      { name: "position", label: "Position" },
    ],
    columns: ["firstName", "lastName", "email", "company", "position"],
  },
};

export function recordId(record) {
  return record?._id || record?.id;
}
