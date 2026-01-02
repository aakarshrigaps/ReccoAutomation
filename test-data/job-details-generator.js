export class JobDetailsGenerator {
   constructor() {
      this.jobData = this.generateJobDetails(); // create fresh job data

      // Map questions -> answers dynamically
      this.responseMap = {
         "job title": this.jobData.title,
         "technical skills": this.jobData.technicalSkills.join("\n"),
         "experience range": this.jobData.experience,
         "salary range": this.jobData.salary,
         "employment type": this.jobData.employmentType,
         location: this.jobData.location,
         "work model": this.jobData.workModel,
         "additional details": this.jobData.additionalDetails,
         summary: "Good",
      };

      this.attributeKeywords = {
         "technical skills": [
            "skills",
            "key skills",
            "must-have skills",
            "technical skills",
            "programming languages",
            "frameworks",
            "technologies",
         ],
         "experience range": [
            "experience",
            "years of experience",
            "professional background",
         ],
         "salary range": ["salary", "compensation", "pay range"],
         "employment type": [
            "employment type",
            "contract type",
            "role type",
            "type",
            "position",
         ],
         "work model": [
            "work model",
            "working model",
            "work arrangement",
            "onsite, remote or hybrid",
            "remote, on-site or hybrid",
            "onsite, hybrid or remote",
            "hybrid, on-site or remote",
            "remote, hybrid or on-site",
            "hybrid, remote or on-site",
            "remote",
            "onsite",
            "on-site",
            "hybrid",
         ],
         location: ["location", "work location", "city"],
         "additional details": [
            "additional details",
            "other requirements",
            "extra info",
         ],
         "job title": ["title", "position", "role"],
         summary: ["summary", "overview", "final summary"],
      };
   }

   generateJobDetails() {
      return {
         title: this.getRandomJobTitle(),
         technicalSkills: this.getRandomTechnicalSkills(),
         experience: this.getRandomExperience(),
         salary: this.getRandomSalary(),
         employmentType: this.getRandomEmploymentType(),
         location: this.getRandomLocation(),
         workModel: this.getRandomWorkModel(),
         additionalDetails: "No",
      };
   }

   getRandomSalary() {
      const min = 60000;
      const max = 80000;
      const salary = Math.floor(Math.random() * (max - min + 1) + min);
      return `$${salary} – $${salary + 10000} annually, negotiable`;
   }

   getRandomEmploymentType() {
      const types = ["Permanent", "Contract", "Temporary", "Internship"];
      return types[Math.floor(Math.random() * types.length)];
   }

   getRandomLocation() {
      const locations = [
         "New York, NY",
         "San Francisco, CA",
         "Austin, TX",
         "Seattle, WA",
         "Remote",
         "Chicago, IL",
         "Boston, MA",
         "Los Angeles, CA",
         "Denver, CO",
         "Atlanta, GA",
      ];
      return Math.random() > 0.5
         ? "Remote"
         : locations[Math.floor(Math.random() * locations.length)];
   }

   getRandomWorkModel() {
      const models = ["On-site", "Remote", "Hybrid"];
      return models[Math.floor(Math.random() * models.length)];
   }

   getRandomJobTitle() {
      const titles = [
         "Software Developer",
         "Frontend Engineer",
         "Backend Developer",
         "Full Stack Developer",
         "DevOps Engineer",
         "Data Scientist",
         "QA Engineer",
         "Product Manager",
         "UI/UX Designer",
         "Mobile App Developer",
      ];
      return titles[Math.floor(Math.random() * titles.length)];
   }

   getRandomTechnicalSkills() {
      const skills = [
         "Python - 3 years",
         "JavaScript - 3 years",
         "HTML/CSS - 3 years",
         "React - 2 years",
         "Node.js - 2 years",
         "REST APIs - 2 years",
         "SQL (MySQL/PostgreSQL) - 2 years",
         "Git/GitHub - 3 years",
         "Docker - 1 year",
         "AWS (EC2, S3) - 1 year",
      ];
      return [...skills].sort(() => 0.5 - Math.random()).slice(0, 5);
   }

   // getRandomSoftSkills() {
   //    const skills = [
   //       "Problem-solving",
   //       "Communication",
   //       "Teamwork",
   //       "Adaptability",
   //       "Analytical thinking",
   //       "Time management",
   //       "Attention to detail",
   //    ];
   //    return [...skills].sort(() => 0.5 - Math.random()).slice(0, 5);
   // }

   getRandomExperience() {
      const min = Math.floor(Math.random() * 5) + 1; // 1–5
      const max = min + Math.floor(Math.random() * 5) + 1; // min+1 → min+5
      return `${min}-${max} years`;
   }

   // Helper to get response by AI question key
   getResponseFor(questionKey) {
      return this.responseMap[questionKey];
   }

   getRequestedAttribute(message) {
      const lower = message.toLowerCase();

      // Check for summary first (no request phrases needed)
      if (this.matchesKeywords(lower, "summary") && !lower.includes("?")) {
         return "summary";
      }

      // Extract request part from common request phrases
      const requestPart = this.extractRequestPart(lower);

      // Check if attribute is mentioned in request part
      if (requestPart) {
         const attribute = this.findAttributeInText(requestPart);
         if (attribute) return attribute;
      }

      // Check if attribute is mentioned before question mark
      if (lower.includes("?")) {
         // Get text before the question mark
         const beforeQuestion = lower
            .substring(0, lower.lastIndexOf("?"))
            .trim();

         // Split the text into words or phrases to traverse from the end
         const words = beforeQuestion.split(/\s+/).reverse(); // reverse to start from the end

         for (let i = 0; i < words.length; i++) {
            const textToCheck = words.slice(i).reverse().join(" "); // rebuild text from current word to the end
            const attribute = this.findAttributeInText(textToCheck);
            if (attribute) return attribute;
         }
      }

      return null;
   }

   extractRequestPart(lower) {
      const phrases = [
         "what is the",
         "what are the",
         "could you",
         "would you",
         "let me know",
         "provide",
         "share",
         "tell",
         "give",
         "specify",
         "list",
         "mention",
         "include",
         "state",
         "start by",
         "i need",
         "i want",
         "can you",
         "which",
      ];

      for (const phrase of phrases) {
         const index = lower.indexOf(phrase);
         if (index !== -1) {
            return lower.substring(index + phrase.length).trim();
         }
      }
      return null;
   }

   findAttributeInText(text) {
      for (const [attribute, keywords] of Object.entries(
         this.attributeKeywords
      )) {
         if (attribute === "summary") continue;
         if (keywords.some((keyword) => text.includes(keyword))) {
            return attribute;
         }
      }
      return null;
   }

   matchesKeywords(text, attribute) {
      return (
         this.attributeKeywords[attribute]?.some((keyword) =>
            text.includes(keyword)
         ) ?? false
      );
   }
}
