// A2 is hidden for now: no link in the menus, no card to open, no page, not in the profile or the administration.
// Show it again: ALIF_SHOW_A2=1 (server: /opt/alif/.env.production, then build and restart). The lessons themselves stay in the code.
export const A2_VISIBLE = process.env.ALIF_SHOW_A2 === "1";
