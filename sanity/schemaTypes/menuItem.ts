import { defineField, defineType } from "sanity";

export const menuItem = defineType({
  name: "menuItem",
  title: "Menu Item",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Item Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Appetizers", value: "appetizers" },
          { title: "Main Course", value: "main" },
          { title: "Desserts", value: "desserts" },
          { title: "Beverages", value: "beverages" },
          { title: "Sides", value: "sides" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "allergens",
      title: "Allergens",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Gluten", value: "gluten" },
          { title: "Dairy", value: "dairy" },
          { title: "Nuts", value: "nuts" },
          { title: "Shellfish", value: "shellfish" },
          { title: "Eggs", value: "eggs" },
          { title: "Soy", value: "soy" },
        ],
      },
    }),
    defineField({
      name: "available",
      title: "Available",
      type: "boolean",
      initialValue: true,
    }),
  ],
  orderings: [
    {
      title: "Category",
      name: "categoryAsc",
      by: [{ field: "category", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", media: "image" },
    prepare({ title, media }) {
      return { title, media };
    },
  },
});
