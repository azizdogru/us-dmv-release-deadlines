const data = require("./data/dmv-release-deadlines.json");

function getStateDmvRule(slugOrName) {
  if (!slugOrName) return null;
  const q = String(slugOrName).trim().toLowerCase();
  return data.find((r) => r.slug === q || r.state.toLowerCase() === q) || null;
}

function listStatesByDeadline(maxDays = 30) {
  return data.filter((r) => r.statutoryDeadlineDays <= maxDays);
}

function getAllDmvRules() {
  return data;
}

module.exports = { data, getStateDmvRule, listStatesByDeadline, getAllDmvRules };
