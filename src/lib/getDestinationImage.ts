const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop';

export function getDestinationImage(destination?: string) {
  if (!destination) {
    return DEFAULT_IMAGE;
  }

  const city = destination.toLowerCase();

  const images: Record<string, string> = {
    paris:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1600&auto=format&fit=crop',
    tokyo:
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1600&auto=format&fit=crop',
    london:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1600&auto=format&fit=crop',
    dubai:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop',
  };

  const matchedCity = Object.keys(images).find((key) => city.includes(key));

  if (matchedCity) {
    return images[matchedCity];
  }

  // Unsplash closed its random-photo address, so use one reliable photo.
  return DEFAULT_IMAGE;
}
