// Schreibt die Commit-Zeit nach src/stand.js (nicht im Repo). Läuft über tauri.conf.json vor jedem Build und vor „npm run dev“.
// Beim Release baut GitHub den Tag, also steht dort die Zeit des Commits „Version x.y.z“.
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
let zeit = "";
try { zeit = execFileSync("git", ["log", "-1", "--format=%cI"], { cwd: import.meta.dirname, encoding: "utf8" }).trim(); }
catch (e) { console.warn("Commit-Zeit unbekannt: " + e.message); }
writeFileSync(new URL("../src/stand.js", import.meta.url), `window.COMMIT_ZEIT=${JSON.stringify(zeit)};\n`);
