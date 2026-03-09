export async function getFutureVoistlused() {
  const res = await fetch("http://localhost:5000/ujutabel/vostlused/future");
  return res.json();
}

export async function getCompetitions() { const res = await fetch("http://localhost:5000/ujutabel/future"); return res.json(); }