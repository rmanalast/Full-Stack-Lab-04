import { useEntryForm } from "../hooks/useEntryForm";
import EmployeeDirectory from "../components/EmployeeDirectory/EmployeeDirectory";

export function EmployeePage() {
  const { formValues, errors, handleChange, trySubmit } = useEntryForm({
    name: "",
    department: "",
  });

  async function handleAddEmployee() {
    await trySubmit();
  }

  return (
    <main>
      <h1>Add Employee</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAddEmployee();
        }}
      >
        <label>
          Name:
          <input
            type="text"
            value={formValues.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>

        <label>
          Department:
          <input
            type="text"
            value={formValues.department}
            onChange={(e) => handleChange("department", e.target.value)}
          />
          {errors.department && <span className="error">{errors.department}</span>}
        </label>

        <button type="submit">Add Employee</button>
      </form>

      <h2>Current Employees</h2>
      <EmployeeDirectory /> {/* <-- displays the list */}
    </main>
  );
}
