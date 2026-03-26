import React from 'react'
import Card from './components/Card';





const App = () => {
const jobOpenings = [
  {
    logo: "https://www.freepnglogos.com/uploads/google-logo-png/google-logo-png-google-icon-logo-png-transparent-svg-vector-bie-supply-14.png",
    company: "Google",
    jobTitle: "Frontend Software Engineer",
    posted: "5 days ago",
    post: "Build scalable UI systems for Google products used by billions.",
    tag1: "Full Time",
    tag2: "Junior Level",
    payout: "95$/hr",
    location: "Bangalore, India"
  },
  {
    logo: "https://s.yimg.com/zb/imgv1/8c5471bc-3c0a-3801-8b23-7747bd21e027/t_500x300",
    company: "Microsoft",
    jobTitle: "Cloud Solutions Architect",
    posted: "3 days ago",
    post: "Design enterprise solutions on Microsoft Azure cloud platform.",
    tag1: "Full Time",
    tag2: "Senior Level",
    payout: "120$/hr",
    location: "Hyderabad, India"
  },
  {
    logo: "https://sp.yimg.com/ib/th/id/OIP.IZrdGXD9imE7YNZa-LX5aAAAAA?pid=Api&w=148&h=148&c=7&dpr=2&rs=1",
    company: "Apple",
    jobTitle: "iOS Developer",
    posted: "1 week ago",
    post: "Develop cutting-edge iOS applications for Apple ecosystem.",
    tag1: "Full Time",
    tag2: "Senior Level",
    payout: "110$/hr",
    location: "Cupertino, USA"
  },
  {
    logo: "https://i.pinimg.com/736x/86/86/5c/86865c428d278b463ae89c92963986d8.jpg",
    company: "Amazon",
    jobTitle: "Backend Software Engineer",
    posted: "4 days ago",
    post: "Build scalable backend services powering Amazon platforms.",
    tag1: "Full Time",
    tag2: "Junior Level",
    payout: "90$/hr",
    location: "Seattle, USA"
  },
  {
    logo: "https://i.pinimg.com/1200x/0a/db/09/0adb09b6580d9c13a6fd4af026649940.jpg",
    company: "Meta",
    jobTitle: "React Frontend Developer",
    posted: "6 days ago",
    post: "Develop immersive social experiences for billions of users.",
    tag1: "Part Time",
    tag2: "Junior Level",
    payout: "85$/hr",
    location: "Menlo Park, USA"
  },
  {
    logo: "https://i.pinimg.com/1200x/3c/16/69/3c166947763be9a6a9e2be1416447f00.jpg",
    company: "Nvidia",
    jobTitle: "AI Software Engineer",
    posted: "2 days ago",
    post: "Develop GPU-accelerated AI frameworks and machine learning tools.",
    tag1: "Full Time",
    tag2: "Senior Level",
    payout: "130$/hr",
    location: "Santa Clara, USA"
  },
  {
    logo: "https://i.pinimg.com/1200x/72/a0/50/72a0500ff35991d147a6b48e4bffc721.jpg",
    company: "Netflix",
    jobTitle: "Data Engineer",
    posted: "5 days ago",
    post: "Build big-data pipelines to optimize streaming experience.",
    tag1: "Full Time",
    tag2: "Senior Level",
    payout: "125$/hr",
    location: "Los Angeles, USA"
  },
  {
    logo: "https://i.pinimg.com/1200x/e4/88/77/e488777d759169c74b74aa95f07adbed.jpg",
    company: "Tesla",
    jobTitle: "Autopilot Software Engineer",
    posted: "3 days ago",
    post: "Develop autonomous driving algorithms for Tesla vehicles.",
    tag1: "Full Time",
    tag2: "Senior Level",
    payout: "140$/hr",
    location: "Austin, USA"
  },
  {
    logo: "https://s.yimg.com/zb/imgv1/88d3d3e7-0bc2-341f-a0a5-766c52546038/t_500x300",
    company: "Adobe",
    jobTitle: "UI/UX Designer",
    posted: "1 day ago",
    post: "Design next-generation creative tools and digital experiences.",
    tag1: "Part Time",
    tag2: "Junior Level",
    payout: "80$/hr",
    location: "San Jose, USA"
  },
  {
    logo: "https://s.yimg.com/zb/imgv1/820c6f1f-3ec5-3a40-a2fb-2d4f2388b4fd/t_500x300",
    company: "Oracle",
    jobTitle: "Database Engineer",
    posted: "1 week ago",
    post: "Work on high-performance distributed database systems.",
    tag1: "Full Time",
    tag2: "Senior Level",
    payout: "115$/hr",
    location: "Austin, USA"
  }
];

  return (
    <div className="parent">
      {jobOpenings.map(function(elem){
        return <Card company={elem.company} logo={elem.logo} jobTitle={elem.jobTitle} posted={elem.posted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} payout={elem.payout} location={elem.location}/>
      }
    )}
    </div>
  )
}

export default App