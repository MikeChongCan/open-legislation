import { readFileSync } from "node:fs";
import { compileMessage } from "@lingui/message-utils/compileMessage";
import { build } from "esbuild";
import assert from "node:assert/strict";

const catalogs = {};
const fields = (text) => (text.match(/\{\w+\}/g) || []).sort();
for (const locale of ["en", "zh-TW", "es", "de", "fr"]) {
  const messages = JSON.parse(
    readFileSync("locales/" + locale + ".json", "utf8"),
  );
  const english = JSON.parse(readFileSync("locales/en.json", "utf8"));
  assert.deepEqual(
    Object.keys(messages).sort(),
    Object.keys(english).sort(),
    locale,
  );
  catalogs[locale] = {};
  for (const [key, text] of Object.entries(messages)) {
    assert(text.trim() && !/[<>]/.test(text), locale + " " + key);
    assert.deepEqual(fields(text), fields(english[key]), locale + " " + key);
    catalogs[locale][key] = compileMessage(text);
  }
}
await build({
  stdin: {
    contents: `import {setupI18n} from '@lingui/core';
 export const i18n=setupI18n({locale:'en',messages:${JSON.stringify(catalogs)}})`,
    resolveDir: process.cwd(),
  },
  define: { "process.env.NODE_ENV": '"production"' },
  format: "esm",
  bundle: true,
  minify: true,
  outfile: "lingui.js",
});
