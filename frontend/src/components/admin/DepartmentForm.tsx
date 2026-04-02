import { FormEvent, useState } from "react";

interface DepartmentFormProps {
  onSubmit: (payload: { name: string; description?: string }) => Promise<void>;
  isSubmitting?: boolean;
}

export default function DepartmentForm({ onSubmit, isSubmitting = false }: DepartmentFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    await onSubmit({
      name,
      description: description || undefined
    });

    setName("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Create Department</h2>

      <div className="space-y-4">
        <input
          className="w-full rounded-xl border px-4 py-3 outline-none"
          placeholder="Department name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <textarea
          className="min-h-[120px] w-full rounded-xl border px-4 py-3 outline-none"
          placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-xl bg-[#153585] px-5 py-3 font-medium text-white disabled:opacity-60"
      >
        {isSubmitting ? "Saving..." : "Create Department"}
      </button>
    </form>
  );
}
