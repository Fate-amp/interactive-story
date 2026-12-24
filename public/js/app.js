// A central request function to avoid repititions
export async function request(url, options = {}) {
  const response = await fetch(url, options);
//  Note for later: 204 doesn't return anything so we shouldn't
// try turning the result into json
  const data = response.status === 204 ? null : await response.json();

  // Note for later: I'm checking response.ok because
  // 404 or 500 don't cause an error in fetch
  if (!response.ok) {
    const error = new Error(data.error)
    throw error
  }
  return data
}
