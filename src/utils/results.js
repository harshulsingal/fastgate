const STORAGE_KEY = 'fastgate-research-results-v1';

export function readResults() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return { results: [], error: '' };
    const results = JSON.parse(stored);
    if (!Array.isArray(results)) throw new Error('Invalid saved results');
    return { results, error: '' };
  } catch {
    return { results: [], error: 'Saved results could not be read. New results will stay in this session.' };
  }
}

export function saveResults(results) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
    return '';
  } catch {
    return 'Results could not be saved in this browser. Download the CSV before leaving this page.';
  }
}

export function downloadResults(results) {
  const headers = ['completed_at', 'scenario', 'taps', 'seconds', 'difficulty', 'data_receipt', 'equal_lane', 'ask_explain_confirm', 'unbundled_consent', 'initial_scenario'];
  const rows = results.map((result) => [
    result.completedAt, result.scenario, result.taps, result.seconds, result.difficulty,
    result.concepts.receipt, result.concepts.equalLane, result.concepts.script, result.concepts.unbundled, result.initialScenario ?? '',
  ]);
  const escape = (value) => `"${String(value).replaceAll('"', '""')}"`;
  const csv = [headers, ...rows].map((row) => row.map(escape).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'fastgate-research-results.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
