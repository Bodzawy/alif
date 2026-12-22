import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { lookup } from "@/i18n/translate";
import { LOCALE_ORDER } from "@/lib/locale";

// Every text the interface code translates (<T>text</T>, t("text"), tr("text")) has a translation in every language.
const roots = ["src/components", "src/app"];
const files: string[] = [];
const walk = (p: string) => {
  if (!fs.existsSync(p)) return;
  if (fs.statSync(p).isDirectory()) for (const f of fs.readdirSync(p)) walk(path.join(p, f));
  else if (p.endsWith(".tsx")) files.push(p);
};
roots.forEach(walk);

/** The texts of one expression: a string, or the branches of a condition. */
function texts(node: ts.Node | undefined, out: string[]) {
  if (!node) return;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) out.push(node.text);
  else if (ts.isConditionalExpression(node)) {
    texts(node.whenTrue, out);
    texts(node.whenFalse, out);
  } else if (ts.isParenthesizedExpression(node)) texts(node.expression, out);
}

describe("interface translations", () => {
  it("every translated text of the components exists in all languages", () => {
    const found = new Map<string, string>();
    for (const file of files) {
      const source = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const visit = (node: ts.Node) => {
        const out: string[] = [];
        if (ts.isJsxElement(node) && ["T"].includes(node.openingElement.tagName.getText())) {
          const child = node.children.find((c) => ts.isJsxExpression(c) || ts.isJsxText(c));
          if (child && ts.isJsxText(child)) out.push(child.text.replace(/\s+/g, " ").trim());
          else if (child && ts.isJsxExpression(child)) texts(child.expression, out);
        } else if (ts.isCallExpression(node) && ["t", "tr"].includes(node.expression.getText())) texts(node.arguments[0], out);
        for (const text of out) if (text && /[A-Za-zÄÖÜäöüß]{2}/.test(text)) found.set(text, file);
        ts.forEachChild(node, visit);
      };
      visit(source);
    }
    const missing: string[] = [];
    for (const [text, file] of found) {
      // A text from a variable or with an Arabic letter inside is not a German interface text.
      for (const locale of LOCALE_ORDER.filter((l) => l !== "de")) if (lookup(text, locale) === undefined) missing.push(`${path.basename(file)} | ${text}`);
    }
    expect([...new Set(missing)].sort()).toEqual([]);
  });
});
