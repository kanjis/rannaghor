export const menuItemsQuery = `*[_type == "menuItem" && available == true] | order(category asc, name asc) {
  _id,
  name,
  description,
  price,
  image,
  category,
  allergens
}`;

export const menuItemsByCategoryQuery = `*[_type == "menuItem" && available == true] | order(name asc) {
  _id,
  name,
  description,
  price,
  image,
  category,
  allergens
}`;

export const siteSettingsQuery = `*[_type == "siteSettings"][0] {
  restaurantName,
  tagline,
  address,
  phone,
  email,
  heroImage,
  aboutText,
  announcement,
  googleMapsEmbedUrl
}`;

export const hoursQuery = `*[_type == "hours"][0] {
  monday,
  tuesday,
  wednesday,
  thursday,
  friday,
  saturday,
  sunday,
  specialHours
}`;

export const galleryQuery = `*[_type == "galleryImage"] | order(order asc) {
  _id,
  image,
  caption
}`;
