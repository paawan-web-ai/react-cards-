import React from 'react'
import Card from './Components/Card'

const App = () => {

  const people = [
  {
    name: "Aarav",
    role: "Frontend Developer",
    description: "Builds user interfaces using React and Tailwind.",
    image: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    name: "Meera",
    role: "Backend Developer",
    description: "Handles APIs, databases, and server logic.",
    image: "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    name: "Rohan",
    role: "Full Stack Developer",
    description: "Works on both frontend and backend systems.",
    image: "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    name: "Ananya",
    role: "UI/UX Designer",
    description: "Designs clean and user-friendly interfaces.",
    image: "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    name: "Kabir",
    role: "DevOps Engineer",
    description: "Manages deployment, CI/CD, and cloud services.",
    image: "https://randomuser.me/api/portraits/men/5.jpg"
  },
  {
    name: "Ishita",
    role: "Mobile App Developer",
    description: "Creates Android and iOS applications.",
    image: "https://randomuser.me/api/portraits/women/6.jpg"
  },
  {
    name: "Arjun",
    role: "Data Scientist",
    description: "Analyzes data to find insights and patterns.",
    image: "https://randomuser.me/api/portraits/men/7.jpg"
  },
  {
    name: "Neha",
    role: "QA Engineer",
    description: "Tests software to ensure quality and reliability.",
    image: "https://randomuser.me/api/portraits/women/8.jpg"
  },
  {
    name: "Vikram",
    role: "Cybersecurity Analyst",
    description: "Protects systems from cyber threats.",
    image: "https://randomuser.me/api/portraits/men/9.jpg"
  },
  {
    name: "Priya",
    role: "Product Manager",
    description: "Plans features and coordinates product development.",
    image: "https://randomuser.me/api/portraits/women/10.jpg"
  }
];

  return (
    <div className='bg-gray-300 flex flex-wrap  p-5 gap-2  min-h-screen'>
     {people.map((val,idx)=>{
      return <Card
                key={idx}
                name={val.name}
                role={val.role}
                description={val.description}
                image={val.image}
              />
     })}
      
    </div>
  )
}

export default App