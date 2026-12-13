/*
 * Les readme alimentent trois endroits : la page d'accueil du dépôt, la documentation du
 * client et le site. Seul GitHub sait afficher les tableaux, les images et le HTML ; les
 * deux autres n'ont qu'un petit lecteur Markdown.
 *
 * Ce qui ne vaut que pour GitHub s'écrit donc entre deux marqueurs, sur leur propre ligne :
 *
 *     <!-- github -->
 *     … tableau des versions, barres d'avancement, crédits …
 *     <!-- /github -->
 */

const BLOC = /^<!-- github -->\n[\s\S]*?^<!-- \/github -->\n?/gm;
const MARQUEUR = /^<!-- \/?github -->\n?/gm;

/** Le texte pour le client et le site : les blocs GitHub disparaissent avec leur contenu */
export function horsGithub (texte) {
    return texte.replace(/\r\n/g, "\n").replace(BLOC, "").replace(/\n{3,}/g, "\n\n");
}

/** Le texte pour GitHub : seuls les marqueurs disparaissent */
export function pourGithub (texte) {
    return texte.replace(/\r\n/g, "\n").replace(MARQUEUR, "");
}
