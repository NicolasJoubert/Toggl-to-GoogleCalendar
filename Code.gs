// --- CONFIGURATION ---
const scriptProperties = PropertiesService.getScriptProperties();
const TOGGL_TOKEN = scriptProperties.getProperty('TOGGL_TOKEN');
const CALENDAR_ID = scriptProperties.getProperty('CALENDAR_ID');

const CONFIG = {
  SYNC_HOURS_BACK: 24,
};

// --- HELPERS ---

function togglGet(path, token) {
  const url = `https://api.track.toggl.com/api/v9/${path}`;
  const options = {
    method: 'get',
    headers: {
      Authorization: 'Basic ' + Utilities.base64Encode(token + ':api_token'),
    },
    muteHttpExceptions: true,
  };

  const response = UrlFetchApp.fetch(url, options);
  if (response.getResponseCode() !== 200) {
    throw new Error(`Toggl API Erreur : ${response.getContentText()}`);
  }
  return JSON.parse(response.getContentText());
}

function buildProjectMap(token) {
  const me = togglGet('me', token);
  const wid = me.default_workspace_id;
  const projects = togglGet(`workspaces/${wid}/projects?active=both`, token);

  const map = new Map();
  projects.forEach((p) => map.set(p.id, p.name));
  return map;
}

function deduplicateKey(entryId) {
  return `toggl_id_${entryId}`;
}

// --- SYNC PRINCIPALE ---

function syncTogglToGCal() {
  if (!TOGGL_TOKEN || !CALENDAR_ID) {
    throw new Error('Clés manquantes dans les propriétés du script.');
  }

  const now = new Date();
  const startDate = new Date(
    now.getTime() - CONFIG.SYNC_HOURS_BACK * 3600 * 1000,
  );

  const projectMap = buildProjectMap(TOGGL_TOKEN);
  const entries = togglGet(
    `me/time_entries?start_date=${startDate.toISOString()}&end_date=${now.toISOString()}`,
    TOGGL_TOKEN,
  );
  const calendar = CalendarApp.getCalendarById(CALENDAR_ID);

  // Récupération des événements existants pour éviter les doublons
  const existingEvents = calendar.getEvents(startDate, now);
  const existingEventKeys = new Set();

  existingEvents.forEach((ev) => {
    const desc = ev.getDescription();
    if (desc && desc.includes('toggl_id_')) {
      const match = desc.match(/toggl_id_\d+/);
      if (match) existingEventKeys.add(match[0]);
    }
  });

  let added = 0;
  let skipped = 0;

  entries.forEach((entry) => {
    if (!entry.stop) return; // On ignore ce qui tourne encore

    const key = deduplicateKey(entry.id);
    if (existingEventKeys.has(key)) {
      skipped++;
      return;
    }

    const startTime = new Date(entry.start);
    const endTime = new Date(entry.stop);

    // Récupération du nom du projet
    const projectName = projectMap.get(entry.project_id) || 'Sans projet';

    // Formatage des Tags
    const tags =
      entry.tags && entry.tags.length > 0 ? ' #' + entry.tags.join(' #') : '';

    // Titre = Description + Tags
    const eventTitle = `${entry.description || 'Sans description'}${tags}`;

    // Création de l'événement
    calendar.createEvent(eventTitle, startTime, endTime, {
      description: `Projet : ${projectName}\n\nID: ${key}`,
    });

    console.log(`Ajouté : ${eventTitle}`);
    added++;
  });

  console.log(`Sync terminée -- ${added} ajoutés, ${skipped} ignorés.`);
}
