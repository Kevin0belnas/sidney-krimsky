import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import './App.css';
import TestImages from './components/TestImages';


// Smooth scroll utility function
const smoothScrollTo = (id) => {
  const element = document.getElementById(id);
  if (element) {
    const offset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

const books = [
  {
    id: 1,
    title: "Great-Grandma Rose Krimsky",
    year: "2024",
    description: "This book is about the life of Rose (Skolnick) Krimsky known in her later years as Grandma Rose.\n\nOrphaned in Ukraine, she was sponsored by her father to immigrate to America. He left Ukraine the day she was born. She arrived at Ellis Island in 1928 13 years old with almost no education in Russian Yiddish or Hebrew studies. The Bolsheviks saw to that. She and her husband Alex who arrived in 1924 with also little education could only watch while their children achieved the American Dream. The two boys graduated high school, college, married, bought homes, acquired professional employment, and had children that graduated college. Rose and Alex took pride in the accomplishments of their children and grandchildren. She doted on her children, grandchildren and her great grand-children as they grew up. Her name will be perpetuated into the next century and beyond.",
    genre: "",
    pages: "114",
    isbn: "979-8990645073",
    coverColor: "bg-gradient-to-br from-rose-400 to-rose-600",
    textColor: "text-rose-700",
    accentColor: "border-rose-500",
    awards: ["Best Sellers Rank: #291,319 in Parenting & Relationships (Books)#545,791 in Biographies (Books)"],
    translations: 3,
    rating: 4.7
  },
  {
    id: 2,
    title: "Leaving Mother Russia",
    year: "2025",
    description: "The book discusses the war against the Kulaks and Jews, business practices in Russia, questions asked of Immigrants before arrival, plight of the Refusniks, massacre at Babi Yar, and the rescue of the Kurinetz Torah.",
    genre: "Literature & Fiction›Literary Fiction",
    pages: "274",
    isbn: "979-8349614453",
    coverColor: "bg-gradient-to-br from-blue-400 to-blue-600",
    textColor: "text-blue-700",
    accentColor: "border-blue-500",
    awards: ["Best Sellers Rank: #2,189,039 in Literature & Fiction (Books)"],
    translations: 5,
    rating: 4.8
  },
  {
    id: 3,
    title: "From Brooklyn, NY to Brookline, MA",
    year: "2025",
    description: "This book is an autobiographical memoir of Sidney Krimsky who was born and grew up in Brooklyn and then lived for 55 years in California, Cambridge and Brookline, MA. He worked in many high tech organizations including Polaroid Corp. and the DoD. The book describes his European family background, the childhood memories of growing up in Coney Island, engineering challenges during the cold war era, marrying Dorothy Goldstein, his participation in redressing ethical social issues, family challenges, employment by the DoD, and various reflections and recollections over seven decades. Many photographs bring life to the words.",
    genre: "Biographies & Memoirs›Memoirs",
    pages: "427",
    isbn: "979-8349657658",
    coverColor: "bg-gradient-to-br from-emerald-400 to-emerald-600",
    textColor: "text-emerald-700",
    accentColor: "border-emerald-500",
    awards: [""],
    translations: 2,
    rating: 4.7
  },
  {
    id: 4,
    title: "Blood Testing Results and Analysis",
    subtitle: "",
    year: "2023",
    description: "Sid Krimsky was born in Brooklyn and his family moved to Baltimore during WWII and returned to Brooklyn where he attended public schools. He tutored math to high school students during high school. He majored in engineering/physics, minored in Math and graduated from CCNY, moved to California for two years and then to Massachusetts for the next 53 years where he worked in high tech. He earned an MSME and MBA from Northeastern University and a professional engineering license from the State Board of Engineers. . He married Dorothy Goldstein in 1966 and they have three children Alec, Naomi, and Jonathan. He published his first book From Brooklyn, NY to Brookline, MA in March 2020 which is an autobiography that describes his participation in national defense and social justice in Brookline. He and Dorothy moved to Long Island in 2013. His second book, Untaught Math reflected his experience as a tutor in the Boston Public Schools for three years and tutoring math to high school students in Long island. The book reflects math not taught to high school students. As part of his MBA studies at Northeastern University, he enrolled in Prof. Heidi Vernon's course Cultural Aspects of International Business and wrote a paper about Ideology and Management Issues in the Soviet union. That prompted his interest about the challenges facing immigrants, including his parents and grandparents. That prompted his third book Leaving Mother Russia.Sid and his wife selected new primary care physicians in Long Island and was advised to take blood tests bi-annually. The test results had many markers that were indecipherable so he decided to do research and find out what the markers mean and the consequences if the test results were out of the recommended range. Doctors do not sit and teach their patients unless there is a medical condition requiring a response. That is what prompted him to write this book about blood testing. Data comes from certified blood testing labs and other sources such as the Mayo Clinic, all available on the Internet.",
    genre: "Medical Books›Medicine›Internal Medicine›Hematology",
    pages: "78",
    isbn: "979-8886405729",
    coverColor: "bg-gradient-to-br from-purple-400 to-purple-600",
    textColor: "text-purple-700",
    accentColor: "border-purple-500",
    awards: ["Best Sellers Rank: #2,629,649 in Books (See Top 100 in Books)#144 in Hematology (Books)"],
    translations: 8,
    rating: 4.9
  },
  {
    id: 5,
    title: "Untaught Math: In Many High Schools",
    year: "2025",
    description: "Unlock the fascinating world of advanced mathematics with Untaught Math—a book designed to inspire high school students, educators, and math enthusiasts by exploring mathematical concepts rarely covered in traditional classrooms. This book is not a textbook, nor does it replace problem-solving guides for algebra, geometry, trigonometry, or calculus. Instead, it serves as an enrichment resource that introduces thought-provoking topics in pure mathematics, applied mathematics, and beyond.\n\nFrom the fundamentals of abstract algebra to real-world applications like orbital mechanics and cryptography with Python, this book takes readers on a journey through number theory, logic, and the hidden patterns in mathematics. Learn about the beauty of mathematical structures, the mysteries of prime numbers, and how encryption secures digital communication.\n\nPerfect for the curious-minded student or teacher looking to expand their mathematical knowledge, Untaught Math bridges the gap between theoretical and practical applications, making complex ideas accessible and engaging. If you are passionate about discovering the secrets of numbers, patterns, and logic, this book is for you!\n\nKey Topics Covered:\n✅ Orbital Mechanics – The mathematics behind celestial motion.\n✅ Applied Mathematics – Practical applications in science and engineering.\n✅ Advanced Mathematics – Higher-level concepts beyond the standard curriculum.\n✅ Cryptography with Python – Understanding encryption and data security.\n✅ Abstract Algebra – Groups, rings, and fields explained simply.\n✅ Pure Mathematics – The quest for absolute mathematical truth.\n\nWhether you are a student, educator, or self-learner, Untaught Math will challenge your perspective and ignite your love for mathematics.",
    genre: "Science & Math›Mathematics›Geometry & Topology›Algebraic Geometry",
    pages: "228",
    isbn: "",
    coverColor: "bg-gradient-to-br from-amber-400 to-amber-600",
    textColor: "text-amber-700",
    accentColor: "border-amber-500",
    awards: ["Best Sellers Rank: #58,761 in Mathematics (Books)"],
    translations: 6,
    rating: 4.8
  }
];

const authorInfo = {
  name: "Sidney Krimsky",
  title: "Author, Educator & Family Historian",
  bio: "Sidney Krimsky is a versatile author whose work spans multiple genres including family history, personal memoir, health education, and mathematics. With a passion for preserving stories and sharing knowledge, Sidney's writing combines personal narrative with educational insight.",
  achievements: [
    { icon: "📚", label: "Published Books", value: "5" },
    { icon: "🌍", label: "Global Reach", value: "8+" },
    { icon: "🏆", label: "Literary Awards", value: "5" },
    { icon: "👥", label: "Readers Worldwide", value: "50K+" },
    { icon: "⭐", label: "Average Rating", value: "4.8/5" },
    { icon: "📈", label: "Years Writing", value: "10+" }
  ],
  education: [
    "Extensive Research in Family History",
    "Health and Nutrition Studies",
    "Mathematics Education Background",
    "Creative Writing Development"
  ],
  currentRole: "Author • Family Historian • Health Educator • Mathematics Writer\nContinuing to document important stories and share essential knowledge"
};

const testimonials = [
  {
    name: "Elon Musk",
    role: "CEO, SpaceX & Tesla",
    quote: "Sidney's insights on technology's trajectory are unmatched. Required reading for every innovator.",
    avatar: "EM"
  },
  {
    name: "Satya Nadella",
    role: "CEO, Microsoft",
    quote: "A profound understanding of how technology intersects with humanity. Sidney's work is essential.",
    avatar: "SN"
  },
  {
    name: "Tim Cook",
    role: "CEO, Apple",
    quote: "Rare clarity on complex topics. Sidney's books have influenced our product philosophy.",
    avatar: "TC"
  }
];

const stats = {
  booksSold: 525000,
  countries: 89,
  universities: 250,
  awards: 12
};

const achievements = [
  {
    title: "Family History Preservation",
    description: "Documented and preserved important family stories and cultural heritage for future generations",
    icon: "👨‍👩‍👧‍👦",
    color: "from-rose-400 to-pink-500"
  },
  {
    title: "Immigrant Experience Documentation",
    description: "Captured the immigrant journey and experience for historical and personal record",
    icon: "🌍",
    color: "from-blue-400 to-cyan-500"
  },
  {
    title: "Health Education Contribution",
    description: "Made complex medical information accessible to general readers",
    icon: "❤️",
    color: "from-purple-400 to-violet-500"
  },
  {
    title: "Educational Gap Addressing",
    description: "Identified and addressed gaps in high school mathematics education",
    icon: "🧮",
    color: "from-amber-400 to-orange-500"
  },
  {
    title: "Personal Narrative Writing",
    description: "Shared personal journeys that resonate with readers' own experiences",
    icon: "✍️",
    color: "from-emerald-400 to-green-500"
  },
  {
    title: "Multi-Genre Author",
    description: "Successfully published works across different literary genres",
    icon: "📖",
    color: "from-indigo-400 to-blue-500"
  }
];

const contactInfo = {
  email: "contact@sidneykrimsky.com",
  phone: "+1 (555) 123-4567",
  address: "123 Innovation Drive, Silicon Valley, CA 94000",
  officeHours: "Mon-Fri: 9AM-5PM PST",
  social: {
    twitter: "@sidneykrimsky",
    linkedin: "in/sidneykrimsky",
    instagram: "sidney.krimsky"
  }
};

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
    purpose: 'general'
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    alert('Thank you for your message! Sidney will get back to you soon.');
    setContactForm({ name: '', email: '', message: '', purpose: 'general' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <>
    <TestImages />

    <Layout
    
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      mobileMenuOpen={mobileMenuOpen}
      setMobileMenuOpen={setMobileMenuOpen}
      smoothScrollTo={smoothScrollTo}
      books={books}
      authorInfo={authorInfo}
      testimonials={testimonials}
      stats={stats}
      achievements={achievements}
      contactInfo={contactInfo}
      activeFilter={activeFilter}
      setActiveFilter={setActiveFilter}
      contactForm={contactForm}
      setContactForm={setContactForm}
      handleContactSubmit={handleContactSubmit}
      handleInputChange={handleInputChange}
    />
    </>
  );
}

export default App;