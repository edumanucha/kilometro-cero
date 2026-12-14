// Ajusta el proyecto Android que genera "npx cap add android": permisos, ícono y nombre del canal de avisos.
const fs = require('fs'), path = require('path');
const app = path.join(__dirname, '..', 'android', 'app', 'src', 'main');
const man = path.join(app, 'AndroidManifest.xml');
let m = fs.readFileSync(man, 'utf8');
const permisos = ['ACCESS_COARSE_LOCATION', 'ACCESS_FINE_LOCATION', 'FOREGROUND_SERVICE', 'FOREGROUND_SERVICE_LOCATION', 'POST_NOTIFICATIONS', 'WAKE_LOCK', 'RECEIVE_BOOT_COMPLETED', 'SCHEDULE_EXACT_ALARM', 'USE_EXACT_ALARM'];
const faltan = permisos.filter(p => !m.includes(`android.permission.${p}"`)).map(p => `    <uses-permission android:name="android.permission.${p}" />`).join('\n');
m = m.replace('</manifest>', faltan + '\n</manifest>');
fs.writeFileSync(man, m);
// Textos de la notificación de "actividad en curso"
const str = path.join(app, 'res', 'values', 'strings.xml');
let s = fs.readFileSync(str, 'utf8');
if (!s.includes('capacitor_background_geolocation_notification_channel_name'))
  s = s.replace('</resources>', '    <string name="capacitor_background_geolocation_notification_channel_name">Actividad en curso</string>\n</resources>');
fs.writeFileSync(str, s);
// Ícono: el mismo de la página (sin el ícono adaptativo por defecto de Capacitor)
const icono = path.join(__dirname, '..', '..', 'icon-512.png');
const res = path.join(app, 'res');
for (const d of fs.readdirSync(res)) {
  if (d.startsWith('mipmap-anydpi')) fs.rmSync(path.join(res, d), { recursive: true, force: true });
  else if (d.startsWith('mipmap-')) for (const f of ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png']) fs.copyFileSync(icono, path.join(res, d, f));
}
console.log('Android ajustado');
