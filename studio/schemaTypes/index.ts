import { defineArrayMember, defineField, defineType } from "sanity";

const block = (name: string, title: string, withText: boolean) =>
  defineArrayMember({
    name,
    title,
    type: "object",
    fields: [
      defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
      ...(withText ? [defineField({ name: "text", type: "text" })] : []),
    ],
  });

export const schemaTypes = [
  defineType({
    name: "page",
    title: "Page",
    type: "document",
    fields: [
      defineField({ name: "title", type: "string", validation: (r) => r.required() }),
      defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
      defineField({
        name: "blocks",
        type: "array",
        of: [block("heroBlock", "Hero", true), block("textBlock", "Text", true), block("ctaBlock", "Call to action", false)],
      }),
    ],
  }),
];
