// Photos in public/images that the admin can pick in Settings. Add new file names here.
export const websitePhotos = [
  'hero.jpeg', 'hero2.jpeg', 'hero3.jpeg', 'hero4.jpeg', 'hero5.jpeg', 'hero6.jpeg', 'hero7.jpg',
  'men.jpeg', 'men1.jpeg', 'men2.jpg', 'men3.jpg', 'men4.jpeg', 'women.jpg', 'women3.jpg', 'women4.jpeg', 'women5.jpg',
  'bifold.jpg', 'slim.jpeg', 'slim2.jpg', 'wallet.jpeg', 'wooden.jpeg',
].map((file) => `/images/${file}`)

// Used until the admin chooses another photo.
export const photos = {
  about: '/images/men4.jpeg',
  contact: '/images/wooden.jpeg',
}

// Optional photo credit link in the footer. Free stock photos (e.g. Vecteezy) require one.
export const photoCredit = ''
