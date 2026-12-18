import React from "react";

import Card from "./components/Card";

const App = () => {
  const jobOpenings = [
    {
      id: 1,
      brandLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
      company: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hour",
      location: "Bangalore, India",
    },
    {
      id: 2,
      brandLogo: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
      company: "Meta",
      datePosted: "2 weeks ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$65/hour",
      location: "Mumbai, India",
    },
    {
      id: 3,
      brandLogo: "https://www.google.com/s2/favicons?domain=apple.com&sz=128",
      company: "Apple",
      datePosted: "1 day ago",
      post: "iOS Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hour",
      location: "Hyderabad, India",
    },
    {
      id: 4,
      brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
      company: "Amazon",
      datePosted: "3 days ago",
      post: "Software Development Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$40/hour",
      location: "Delhi, India",
    },
    {
      id: 5,
      brandLogo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
      company: "Netflix",
      datePosted: "1 week ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$70/hour",
      location: "Mumbai, India",
    },
    {
      id: 6,
      brandLogo:
        "https://imgs.search.brave.com/dNM5-ELWX1rBGGT6ERTxoJdJsiyAxuAMHu0ojE_6TgI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tYWls/bWV0ZW9yLmNvbS9s/b2dvcy9hc3NldHMv/UE5HL01pY3Jvc29m/dF9Mb2dvXzUxMnB4/LnBuZw",
      company: "Microsoft",
      datePosted: "4 days ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$50/hour",
      location: "Bangalore, India",
    },
    {
      id: 7,
      brandLogo: "https://www.google.com/s2/favicons?domain=nvidia.com&sz=128",
      company: "NVIDIA",
      datePosted: "2 weeks ago",
      post: "AI/ML Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$75/hour",
      location: "Pune, India",
    },
    {
      id: 8,
      brandLogo: "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
      company: "Adobe",
      datePosted: "6 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$42/hour",
      location: "Noida, India",
    },
    {
      id: 9,
      brandLogo: "https://www.google.com/s2/favicons?domain=oracle.com&sz=128",
      company: "Oracle",
      datePosted: "3 weeks ago",
      post: "Backend Developer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$48/hour",
      location: "Hyderabad, India",
    },
    {
      id: 10,
      brandLogo: "https://www.google.com/s2/favicons?domain=openai.com&sz=128",
      company: "OpenAI",
      datePosted: "2 days ago",
      post: "AI Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$85/hour",
      location: "Bangalore, India",
    },
  ];

  return (
    <div className="parent flex flex-wrap gap-7 min-h-screen justify-center  w-full bg-black p-4">
      {jobOpenings.map(function (elem, idx) {
        return (
          <div key={idx}>
            <Card
              company={elem.company}
              post={elem.post}
              datePosted={elem.datePosted}
              tag1={elem.tag1}
              tag2={elem.tag2}
              pay={elem.pay}
              location={elem.location}
              brandLogo={elem.brandLogo}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
