import { expect, test } from "bun:test";
import { iframeSnippet } from "../utils/iframeSnippet";

test("embed exports keep names in the comment and title", () => {
    const html = iframeSnippet("/v/id", '--><b title="test">', 'A & B"', 640, 360, "autoplay", true);
    expect(html.match(/-->/g)).toHaveLength(1);
    expect(html).not.toContain("<b");
    expect(html).toContain("A &amp; B&quot;");
    expect(html).toContain('src="/v/id"');
});
