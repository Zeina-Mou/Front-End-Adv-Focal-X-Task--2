export interface Benefit {
  id: number
  icon: string
  title: string
  description: string
}

export const BENEFITS: Benefit[] = [
  {
    id: 1,
    icon: "/public/assets/icons/graduation.svg",
    title: "Holistic Learning Approach",
    description:
      "Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education.",
  },
  {
    id: 2,
    icon: "/public/assets/icons/crown.svg",
    title: "Experienced Educators",
    description:
      "Our passionate and qualified teachers create a supportive and stimulating learning environment.",
  },
  {
    id: 3,
    icon: "/public/assets/icons/mask.svg",
    title: "Nurturing Environment",
    description:
      "We prioritize safety and provide a warm and caring atmosphere for every child.",
  },
  {
    id: 4,
    icon: "/public/assets/icons/flag.svg",
    title: "Play-Based Learning",
    description:
      "We believe in the power of play to foster creativity, problem-solving skills, and imagination.",
  },
  {
    id: 5,
    icon: "/public/assets/icons/soccer.svg",
    title: "Individualized Attention",
    description:
      "Our small class sizes enable personalized attention, catering to each child's unique needs.",
  },
  {
    id: 6,
    icon: "/public/assets/icons/team.svg",
    title: "Parent Involvement",
    description:
      "We foster a strong parent-school partnership to ensure seamless communication and collaboration.",
  },
]