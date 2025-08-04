export interface Testimonial {
  name: string;
  role: string;
  image: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'John Doe',
    role: 'Customer',
    image: 'john.png',
    quote:
      'BikeAPI has made tracking my bike rides a breeze! I can easily monitor my journey and stay motivated to cycle more.',
  },
  {
    name: 'Jane Smith',
    role: 'Customer',
    image: 'jane.png',
    quote:
      'Using BikeAPI helped me stay consistent with my cycling goals. It’s intuitive and reliable!',
  },
  {
    name: 'Mike Anderson',
    role: 'Customer',
    image: 'mike.png',
    quote:
      'I love the simplicity of BikeAPI. It keeps me focused and I can see my progress easily.',
  },
  {
    name: 'Mine Bianchi',
    role: 'Customer',
    image: 'mine.png',
    quote:
      'Ever since I started using BikeAPI, my rides have become more meaningful. The insights keep me motivated to push harder every day!',
  },
];
