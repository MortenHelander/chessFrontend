import { useCallback, useState } from "react";

export function useForm(initialValues) {
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  };

  const reset = useCallback((values) => {
    setForm(values);
    setErrors({});
  }, []);

  return { form, setForm, errors, setErrors, handleChange, reset };
}
