import { useEntryForm } from "../hooks/useEntryForm";
import Organization from "../components/Organization/Organization";

export function OrganizationPage() {
  const { formValues, errors, handleChange, trySubmit } = useEntryForm({
    role: "",
    name: "",
  });

  async function handleAddRole() {
    await trySubmit();
  }

  return (
    <main>
      <h1>Add Role</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAddRole();
        }}
      >
        <label>
          Role:
          <input
            type="text"
            value={formValues.role}
            onChange={(e) => handleChange("role", e.target.value)}
          />
          {errors.role && <span className="error">{errors.role}</span>}
        </label>

        <label>
          Name:
          <input
            type="text"
            value={formValues.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>

        <button type="submit">Add Role</button>
      </form>

      <h2>Current Roles</h2>
      <Organization /> {/* <-- displays the list */}
    </main>
  );
}