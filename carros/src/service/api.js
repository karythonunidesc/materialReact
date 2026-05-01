export async function getCars() {
  const response = await fetch("https://mockapi.io/cars");
  return response.json();
}
