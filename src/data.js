// All page content lives here so it can be edited without touching components.
const a = (file) => `./assets/${file}`;

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'blog', label: 'Blog' },
  { id: 'services', label: 'Services' },
];

export const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export const STATS = [
  { value: '15 Y.', label: 'Experience' },
  { value: '250+', label: 'Project Completed' },
  { value: '58', label: 'Happy Client' },
];

export const PROCESS_STEPS = [
  { title: '1. Research', icon: a('icon-notes.svg') },
  { title: '2. Analyze', icon: a('icon-graph.svg') },
  { title: '2. Design', icon: a('icon-pencil.svg') },
  { title: '4. Launch', icon: a('icon-computer.svg') },
].map((s) => ({
  ...s,
  text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu.',
}));

export const PROJECTS = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: n,
  image: a(`project-${n}.png`),
  category: 'UI-UX DESIGN',
  title: 'Product Admin Dashboard',
  text: 'Vivamus eleifend convallis ante, non pharetra libero molestie laoreet. Donec id imperdiet lacus.',
}));

export const POSTS = [1, 2, 3, 4].map((n) => ({
  id: n,
  image: a(`blog-${n}.png`),
  date: '22 Oct, 2020',
  comments: '246 Comments',
  title: 'Lorem ipsum dolor sit consea. Nulla purus arcu',
}));

export const SERVICES = ['User Experience (UX)', 'User Interface (UI)', 'Web Development'].map(
  (title) => ({
    title,
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non, laoreet imperdiet orci. Mauris ultrices eget lorem ac vestibulum.',
  }),
);

export const CLIENTS = ['google', 'dribbble', 'linkedin', 'amazon', 'medium', 'spotify'].map(
  (name) => ({ name, logo: a(`logo-${name}.svg`) }),
);

export const TESTIMONIALS = [
  {
    quote:
      '“Nulla efficitur nisl sit amet velit malesuada dapibus. Duis mollis felis turpis, nec semper odio convallis at. Curabitur imperdiet semper arcu, a finibus arcu suscipit in. Donec quis placerat nibh. Maecenas est purus, eleifend ac cursus sed, tincidunt ut sapien. Morbi ornare elit at libero suscipit porta.”',
    name: 'Esther Howard',
    role: 'Managing Director, ABC company',
  },
];

export const CONTACT_DETAILS = [
  { label: 'Address:', value: 'New Mexico 31134' },
  { label: 'My Email:', value: 'mymail@mail.com', href: 'mailto:mymail@mail.com' },
  { label: 'Call Me Now:', value: '00-1234 00000', href: 'tel:00123400000' },
];

// Social icons, in the order each row uses them in the design.
// `hoverIcon` is the white variant exported from Figma; icons without one
// are turned white with a CSS filter on hover.
const fb = { icon: a('social-fb.svg'), hoverIcon: a('social-fb-hover.svg') };
export const ABOUT_SOCIALS = [
  fb,
  { icon: a('social-2.svg') },
  { icon: a('social-3.svg') },
  { icon: a('social-4-hover.svg'), alwaysActive: true },
  { icon: a('social-5.svg') },
];
export const CONTACT_SOCIALS = [
  fb,
  { icon: a('social-2.svg') },
  { icon: a('social-6.svg') },
  { icon: a('social-3.svg') },
  { icon: a('social-7.svg') },
];

export const LOREM_SUB =
  'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.';
export const LOREM_LONG =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non, laoreet imperdiet orci. Mauris ultrices eget lorem ac vestibulum. Suspendis imperdiet,';
export const LOREM_SHORT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla purus arcu, varius eget velit non.';
