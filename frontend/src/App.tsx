import { useState, useEffect } from "react";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  type Student,
} from "./api/students";

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", course: "", year: "" });
  const [editingId, setEditingId] = useState<number | null>(null);

  async function loadStudents() {
    try {
      setError(null);
      const data = await getStudents();
      setStudents(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load students");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const year = parseInt(formData.year, 10);
    if (!formData.name || !formData.course || isNaN(year)) return;
    try {
      if (editingId !== null) {
        await updateStudent(editingId, {
          name: formData.name,
          course: formData.course,
          year,
        });
        setEditingId(null);
      } else {
        await createStudent({
          name: formData.name,
          course: formData.course,
          year,
        });
      }
      setFormData({ name: "", course: "", year: "" });
      await loadStudents();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save student");
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteStudent(id);
      await loadStudents();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete student");
    }
  }

  function startEdit(s: Student) {
    setEditingId(s.id);
    setFormData({ name: s.name, course: s.course, year: String(s.year) });
  }

  function cancelEdit() {
    setEditingId(null);
    setFormData({ name: "", course: "", year: "" });
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8">
      <h1 className="text-3xl font-bold text-pink-400 mb-8">
        Students
      </h1>

      {error && (
        <div className="bg-red-500/20 text-red-300 border border-red-500 rounded px-4 py-2 mb-6">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-4 mb-8 p-4 bg-slate-800 rounded-lg"
      >
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, name: e.target.value }))
          }
          className="px-4 py-2 rounded bg-slate-700 border border-slate-600 focus:border-pink-400 outline-none"
        />
        <input
          type="text"
          placeholder="Course"
          value={formData.course}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, course: e.target.value }))
          }
          className="px-4 py-2 rounded bg-slate-700 border border-slate-600 focus:border-pink-400 outline-none"
        />
        <input
          type="number"
          placeholder="Year"
          value={formData.year}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, year: e.target.value }))
          }
          className="px-4 py-2 rounded bg-slate-700 border border-slate-600 focus:border-pink-400 outline-none w-24"
        />
        <button
          type="submit"
          className="px-6 py-2 rounded bg-pink-500 hover:bg-pink-600 font-medium"
        >
          {editingId !== null ? "Save" : "Add Student"}
        </button>
        {editingId !== null && (
          <button
            type="button"
            onClick={cancelEdit}
            className="px-6 py-2 rounded bg-slate-600 hover:bg-slate-500 font-medium"
          >
            Cancel
          </button>
        )}
      </form>

      {loading ? (
        <p className="text-slate-400">Loading students...</p>
      ) : students.length === 0 ? (
        <p className="text-slate-400">No students yet. Add one above.</p>
      ) : (
        <ul className="space-y-3">
          {students.map((s) => (
            <li
              key={s.id}
              className="flex items-center justify-between gap-4 p-4 bg-slate-800 rounded-lg"
            >
              <>
              <span>
                <strong>{s.name}</strong> — {s.course} (Year {s.year})
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(s)}
                  className="px-4 py-1 rounded bg-amber-600/80 hover:bg-amber-600 text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="px-4 py-1 rounded bg-red-600/80 hover:bg-red-600 text-sm"
                >
                  Delete
                </button>
              </div>
            </>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
