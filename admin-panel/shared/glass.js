// What is liquid glass here: the top bar, the sidebar, dialogs and toasts.
// Cards, tables and the sign-in form are content, so they stay plain.

import { startGlass } from "./glass-page.js";

startGlass({ lens: [".topbar", ".sidebar", ".modal", ".toast"] });
