// Site-wide content taken from the live page (https://www.primeretina.com/).
// Links to other pages point to the live site: only the home page is rebuilt.
const LIVE = 'https://www.primeretina.com';

export const site = {
  name: 'Prime Retina Eye Care Centre',
  title:
    'Prime Retina Eye Care Centre - Best Eye Hospital in Hyderabad, India | Best Eye Doctor in Hyderabad | Best Retina Surgeon in Himayatnagar | Best Retina Surgeon in Gachibowli.',
  description:
    'Prime Retina Eye Care Centre provides a variety of ophthalmic treatments under the guidance of highly skilled eye specialists in Hyderabad. Prime retina takes pride in being the best eye hospital in Hyderabad equipped with modern amenities, specialized eye doctors to provide the best possible patient experience. Call Us @ 8886310202.',
  bio: 'Prime Retina strives to provide the highest quality & value for eye care service and has emerged as the most preferred recognized eye care facility.',
  logo: `${LIVE}/wp-content/uploads/2023/04/logo-300x82.png`,
  logoWhite: `${LIVE}/wp-content/uploads/2023/04/Prime-Retina-Eye-Care-Centre-Logo-White-01.png`,
  copyright: 'Copyright © All rights reserved | Designed & Developed by Prime Retina Private Limited.',
};

export type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: 'Home', href: `${LIVE}/` },
  { label: 'About', href: `${LIVE}/about/` },
  { label: 'Doctors', href: `${LIVE}/doctors/` },
  { label: 'Services', href: `${LIVE}/services/` },
  { label: 'Technology', href: `${LIVE}/technology/` },
  {
    label: 'Gallery',
    children: [
      { label: 'Himayatnagar Branch', href: `${LIVE}/himayatnagar-branch/` },
      { label: 'Gachibowli Branch', href: `${LIVE}/gachibowli-branch/` },
    ],
  },
  {
    label: 'Reviews',
    children: [
      { label: 'Videos', href: `${LIVE}/video-testimonial/` },
      { label: 'Google Reviews', href: `${LIVE}/reviews/` },
    ],
  },
  { label: 'Contact', href: `${LIVE}/contact-us/` },
  {
    label: 'More',
    children: [
      { label: 'Fellowship Program', href: `${LIVE}/fellowship-program/` },
      { label: 'Blogs', href: `${LIVE}/blogs/` },
      { label: 'News & Media', href: `${LIVE}/news-and-media/` },
      { label: 'Empanelled Insurances', href: `${LIVE}/empanelled-insurances/` },
    ],
  },
];

export const quickLinks = [
  { label: 'Home', href: `${LIVE}/` },
  { label: 'Doctors', href: `${LIVE}/doctors/` },
  { label: 'About', href: `${LIVE}/about/` },
  { label: 'Services', href: `${LIVE}/services/` },
  { label: 'Technology', href: `${LIVE}/technology/` },
  { label: 'Contact Us', href: `${LIVE}/contact-us/` },
];

export const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/PrimeRetinaEyeCareCentre' },
  { label: 'Instagram', href: 'https://www.instagram.com/primeretinaeyecarecentre/' },
  { label: 'Twitter', href: 'https://twitter.com/PrimeRetina' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/primeretina-eyecarecentre-a13219147/' },
];

// WhatsApp booking: number and greeting from the live site's chat button.
// Set PUBLIC_WHATSAPP_NUMBER in .env.local to change it.
const waNumber = import.meta.env.PUBLIC_WHATSAPP_NUMBER || '917075204202';
const waGreeting =
  'Hi! Prime Retina Eye Care Centre, Could you please provide me with more information about the services you offer?';
export const whatsappUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waGreeting)}`;

// Phone helpers: "8886310202" -> "88863 10202" and "tel:+918886310202"
export const formatPhone = (digits: string) => `${digits.slice(0, 5)} ${digits.slice(5)}`;
export const telHref = (digits: string) => `tel:+91${digits}`;
export const directionsUrl = (query: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
export const mapEmbedUrl = (query: string) => `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
