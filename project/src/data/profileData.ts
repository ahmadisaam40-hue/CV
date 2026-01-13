import { ProfileData } from '../types';

export const profileData: ProfileData = {
  name: "HUSSAIN M ALMALIKY",
  title: "IT SPECIALIST & PROGRAMMER",
  location: "Iraq - Baghdad",
  email: "hmsfaa70@gmail.com",
  phone: "07733587355",
  bio: "I'm a technology expert with extensive experience in the tech industry and a strong passion for innovation. Skilled in analyzing technical challenges and developing smart, efficient solutions tailored to modern needs. I bring a creative mindset to every project, with a proven ability to generate and implement ideas that drive success and add real value. With a solid track record in project development, I consistently contribute forward-thinking strategies that improve performance and streamline operations. I thrive in dynamic environments and am always looking for new ways to enhance and grow technical solutions.",
  skills: [
    { name: "Project Management", level: 90 },
    { name: "Professional Computer Skills", level: 95 },
    { name: "Teamwork", level: 85 },
    { name: "Time Management", level: 80 },
    { name: "Leadership", level: 85 },
    { name: "Effective Communication", level: 90 },
    { name: "Microsoft Office", level: 95 },
    { name: "Software and Networks", level: 90 }
  ],
  workExperience: [
    {
      company: "EARTHLINK TELECOM",
      position: "TECHNICAL SUPPORT",
      period: "2024 - Present",
      description: "I worked at Earthlink Technical Support Company in the AL Watani Fiber Optic Company and I gained good knowledge in this field."
    },
    {
      company: "AL-BUSTAN COMPANY",
      position: "Maintenance Engineer",
      period: "2023 - 2024",
      description: "I used to work as an engineer in the maintenance of smart devices and computers, both software and hardware, and I have experience in this field."
    }
  ],
  education: [
    {
      institution: "DIJLHA UNIVERSITY COLLEGE",
      degree: "Bachelor of Computer Science",
      period: "2021 - 2024"
    }
  ],
  certificates: [
    { name: "Cisco CCNA" },
    { name: "Cyber Security" },
    { name: "Front-End Web Developer" },
    { name: "Microsoft Excel" }
  ],
  languages: [
    { name: "ENGLISH", proficiency: "Intermediate" },
    { name: "ARABIC", proficiency: "Fluent" }
  ]
};