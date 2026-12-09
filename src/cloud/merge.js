// Какое сохранение оставить, если есть и локальное, и облачное.
// Побеждает то, где игрок дальше по сюжету: глава → допуск → число отметок. При равенстве — более свежее.
// На вход — уже разобранные сохранения (parseSave) или null.
const rank = s => [s.ch, Object.keys(s.past || {}).length, s.level, s.ending ? 1 : 0, Object.keys(s.flags || {}).length, (s.found || []).length];

export function pickSave(local, remote) {
  if (!remote) return local ? 'local' : null;
  if (!local) return 'remote';
  const a = rank(local), b = rank(remote);
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i] ? 'local' : 'remote';
  return (remote.t || 0) > (local.t || 0) ? 'remote' : 'local';
}
