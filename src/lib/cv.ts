import { existsSync } from "node:fs";
import { join } from "node:path";

/** Read while the site is built: the Download CV buttons show only when public/Naren-R-CV.pdf is there. */
export const hasCv = existsSync(join(process.cwd(), "public", "Naren-R-CV.pdf"));
