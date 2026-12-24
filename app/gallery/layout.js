import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Our Work Gallery | Hamra Airconditioner Chhatarpur Extension, New Delhi',
  description: 'Explore AC installation, jet foam cleaning, gas refilling, outdoor unit mounting and appliance repair photos by Hamra Airconditioner in New Delhi.',
  path: '/gallery',
});

export default function GalleryLayout({ children }) {
  return children;
}
