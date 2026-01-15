declare module "latex.js" {
  export interface GeneratorOptions {
    hyphenate?: boolean;
  }

  export class HtmlGenerator {
    constructor(options?: GeneratorOptions);
  }

  export interface ParsedDocument {
    htmlDocument(): Document;
  }

  export function parse(
    latex: string,
    options?: { generator: HtmlGenerator }
  ): ParsedDocument;
}
