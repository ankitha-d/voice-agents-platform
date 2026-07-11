const API = "http://127.0.0.1:8000";

export async function chat(message: string) {
  console.log("Calling API:", `${API}/api/v1/chat/`);

  const res = await fetch(`${API}/api/v1/chat/`, {
    method: "POST",
    mode: "cors",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  console.log("Status:", res.status);

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error);
  }

  return await res.json();
}