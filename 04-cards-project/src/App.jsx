import React from 'react'
import Card from './components/Card'
const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/013/734/184/original/3d-google-logo-google-is-usa-multinational-corporation-free-vector.jpg",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Software Engineer III (L4)",
    tag1: "Full-Time",
    tag2: "Mid-Senior Level",
    pay: "$92 - $135",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.tripfiction.com/wp-content/uploads/2016/08/1920x1080-brands-amazon-logo.jpg",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Senior Product Manager - Tech",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$105 - $160",
    location: "Seattle, WA"
  },
  {
    brandLogo: "https://tse1.mm.bing.net/th/id/OIP.5MoH8qTW_swxJ-jDBlOd8QHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "Data Scientist, Product Analytics",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$85 - $120",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.jpg",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "Digital Hardware Engineer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$75 - $110",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://i.pinimg.com/originals/b2/d9/06/b2d906c4b90768b63db1078cf365ca9f.jpg",
    companyName: "Microsoft",
    datePosted: "10 days ago",
    post: "Cloud Solution Architect (Azure)",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$95 - $145",
    location: "Pune, India"
  },
  {
    brandLogo: "https://i.pinimg.com/originals/c8/bc/49/c8bc4907863e6f8fdc12e13e24d3587d.png",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "Machine Learning Engineer (L5)",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$150 - $220",
    location: "Remote, USA"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.uI2jp3YvHR18LHqMlHEAYAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "Senior AI/ML Research Scientist",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$130 - $190",
    location: "Santa Clara, CA"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.h2_v21br6Yc6K4KvydB0BAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Uber",
    datePosted: "12 hours ago",
    post: "Backend Engineer (Go/Java)",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$80 - $115",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.2dl8Fsjlf8P3vTrKMrtq1AHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "OpenAI",
    datePosted: "2 weeks ago",
    post: "Product Manager, ChatGPT",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$140 - $210",
    location: "San Francisco, CA"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/019/550/748/original/tesla-logo-free-download-free-vector.jpg",
    companyName: "Tesla",
    datePosted: "8 days ago",
    post: "Autopilot Software Intern",
    tag1: "Part-Time",
    tag2: "Junior Level",
    pay: "$45 - $65",
    location: "Palo Alto, CA"
  }
  ];

  return (
    <div className="Parent">
      {jobOpenings.map(function(elem,idx){
        return <div key={idx}>
          <Card company={elem.companyName} post={elem.post}
        tag1={elem.tag1} tag2={elem.tag2} 
        pay={elem.pay} 
        brandLogo={elem.brandLogo} 
        location={elem.location} 
        datePosted={elem.datePosted}/>
        </div>
      })}
    </div>
    
  )
}

export default App
