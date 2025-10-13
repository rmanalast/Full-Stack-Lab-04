import { useState } from "react";
import * as ValidStaffService from "../services/validStaffService";

interface FormValues {
  name: string;
  department?: string;
  role?: string;
}

export function useEntryForm(initialValues: FormValues) {
  const [formValues, setFormValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  async function trySubmit() {
    let result;

    // Add Employee
    if (formValues.department && formValues.name) {
      result = await ValidStaffService.addEmployee(
        formValues.department,
        formValues.name
      );
    }
    // Add Role
    else if (formValues.role && formValues.name) {
      result = await ValidStaffService.addRole(
        formValues.role,
        formValues.name
      );
    } else {
      setErrors({ form: "Missing required fields." });
      return;
    }

    if (!result.success) {
      setErrors({ form: result.error || "Unknown error" });
    } else {
      setFormValues(initialValues); // reset form
      setErrors({});
      alert(
        formValues.department
          ? "Employee added successfully!"
          : "Role added successfully!"
      );
    }
  }

  function handleChange(field: keyof FormValues, value: string) {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  }

  return {
    formValues,
    errors,
    handleChange,
    trySubmit,
  };
}