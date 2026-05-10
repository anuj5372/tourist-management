const BASE_URL = "http://192.168.1.2:8080/tourist-controller";


// Get all tourists
export async function getAllTourists() {
  const response = await fetch(`${BASE_URL}/get-all-tourists`);
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

// Get tourist by ID
export async function getTouristById(id) {
  const response = await fetch(`${BASE_URL}/get-by-id/${id}`);
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

// Register new tourist
export async function addTourist(tourist) {
  const response = await fetch(`${BASE_URL}/add-tourist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tourist),
  });
  if (!response.ok) throw new Error(await response.text());
  return response.text();
}

// Delete tourist
export async function deleteTourist(id) {
  const response = await fetch(`${BASE_URL}/delete-tourist/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error(await response.text());
  return response.text();
}

// Update tourist (full object)
export async function updateTourist(tourist) {
  const response = await fetch(`${BASE_URL}/update-tourist`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tourist),
  });
  if (!response.ok) throw new Error(await response.text());
  return response.text();
}

// Update tourist budget only
export async function updateBudget(id, budget) {
  const response = await fetch(`${BASE_URL}/update-budget-by-id/${id}/${budget}`, {
    method: "PATCH",
  });
  if (!response.ok) throw new Error(await response.text());
  return response.text();
}
