import { defineField, defineType } from "sanity";

export const hours = defineType({
  name: "hours",
  title: "Business Hours",
  type: "document",
  fields: [
    defineField({
      name: "monday",
      title: "Monday",
      type: "string",
      description: "e.g. 11:00 AM - 9:00 PM or Closed",
    }),
    defineField({
      name: "tuesday",
      title: "Tuesday",
      type: "string",
    }),
    defineField({
      name: "wednesday",
      title: "Wednesday",
      type: "string",
    }),
    defineField({
      name: "thursday",
      title: "Thursday",
      type: "string",
    }),
    defineField({
      name: "friday",
      title: "Friday",
      type: "string",
    }),
    defineField({
      name: "saturday",
      title: "Saturday",
      type: "string",
    }),
    defineField({
      name: "sunday",
      title: "Sunday",
      type: "string",
    }),
    defineField({
      name: "specialHours",
      title: "Special Hours / Notes",
      type: "text",
      description: "Holiday hours, temporary closures, etc.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Business Hours" };
    },
  },
});
