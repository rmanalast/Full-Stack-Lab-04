import { useState } from "react";
import * as ValidStaffService from "../services/validStaffService";

interface FormValues {
  name: string;
  role?: string;
  department?: string;
}

export function useEntryForm(initialValues: FormValues) {
  const [formValues, setFormValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Update form values
  function handleChange(field: keyof FormValues, value: string) {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  }

  // Submit handler that checks if we’re adding employee or role
  async function trySubmit() {
    let result;

    if (formValues.department && formValues.name) {
      // Add Employee
      result = await ValidStaffService.addEmployee(
        formValues.department,
        formValues.name
      );
    } else if (formValues.role && formValues.name) {
      // Add Role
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
    }
  }

  return {
    formValues,
    errors,
    handleChange,
    trySubmit,
  };
}