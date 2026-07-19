export interface TeamMember {
  id: number
  slug: string
  name: string
  role: string
  biography: string
  longBiography: string
  imageUrl: string
  imageKey: string
  instagram: string
  linkedin: string
  email: string
  imdb: string
  wikipedia: string
  displayOrder: number
}

export const initialTeamMembers: TeamMember[] = [
  {
    id: 1,
    slug: 'bharathi-ganesh',
    name: 'Bharathi Ganesh',
    role: 'Director',
    biography:
      'The creative leader of 5E Creation, shaping bold ideas into memorable cinematic experiences.',
    longBiography:
      'Bharathi Ganesh leads the creative vision of 5E Creation, guiding each production with a focus on compelling storytelling, visual precision, and meaningful audience connection. Official credits and biography links can be added by the administrator when verified.',
    imageUrl: '',
    imageKey: '',
    instagram: '',
    linkedin: '',
    email: '',
    imdb: '',
    wikipedia: '',
    displayOrder: 1,
  },
  {
    id: 2,
    slug: 'mowriya',
    name: 'Mowriya',
    role: 'Assistant Director (Backend)',
    biography:
      'Assists direction while supporting the backend production workflows that keep every project moving.',
    longBiography:
      'Mowriya supports the direction team across planning and execution, while coordinating the backend production workflows that turn creative decisions into organized, dependable delivery.',
    imageUrl: '',
    imageKey: '',
    instagram: '',
    linkedin: '',
    email: '',
    imdb: '',
    wikipedia: '',
    displayOrder: 2,
  },
  {
    id: 3,
    slug: 'shoban',
    name: 'Shoban',
    role: 'Backend Developer',
    biography:
      'Builds backend architecture, database integrations, server-side functionality, and high-performance web systems.',
    longBiography:
      'Shoban is responsible for the technical foundations behind 5E Creation’s digital experiences, including backend architecture, database integrations, server-side functionality, reliability, and website performance.',
    imageUrl: '',
    imageKey: '',
    instagram: '',
    linkedin: '',
    email: '',
    imdb: '',
    wikipedia: '',
    displayOrder: 3,
  },
  {
    id: 4,
    slug: 'pavithra',
    name: 'Pavithra',
    role: 'Backend Developer',
    biography:
      'Leads backend development, database management, and thoughtful application maintenance.',
    longBiography:
      'Pavithra develops and maintains dependable backend systems, manages application data, and helps ensure the technology behind each 5E Creation experience remains stable and ready to evolve.',
    imageUrl: '',
    imageKey: '',
    instagram: '',
    linkedin: '',
    email: '',
    imdb: '',
    wikipedia: '',
    displayOrder: 4,
  },
]
