function escapeHTML(value: string | number) {
    return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

export function iframeSnippet(src: string, name: string, app: string, width: number | string,
    height: number | string, allow: string, includeName: boolean) {
    const comment = includeName ? "<!-- " + escapeHTML(name).replaceAll("-", "&#45;") + " -->\n" : "";
    return comment + `<iframe width="${escapeHTML(width)}" height="${escapeHTML(height)}" src="${escapeHTML(src)}" title="Watch ${escapeHTML(name)} on ${escapeHTML(app)}" frameborder="0" allow="${escapeHTML(allow)}" allowfullscreen></iframe>`;
}
