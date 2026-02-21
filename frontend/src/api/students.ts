import API_BASE from "./config";

export interface Student {
  id: number;
  name: string;
  course: string;
  year: number;
}

export async function getStudents(): Promise<Student[]> {
  const res = await fetch(`${API_BASE}/students`);
  if (!res.ok) throw new Error("Failed to fetch students");
  return res.json();
}

export async function createStudent(data: {
  name: string;
  course: string;
  year: number;
}): Promise<{ id: number }> {
  const res = await fetch(`${API_BASE}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create student");
  return res.json();
}

export async function updateStudent(
  id: number,
  data: { name: string; course: string; year: number }
): Promise<Student> {
  const res = await fetch(`${API_BASE}/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update student");
  return res.json();
}

export async function deleteStudent(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/students/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete student");
}
