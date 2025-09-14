import React, { useState, useEffect } from 'react';
import '../styles/SkillForm.css';

const SkillForm = ({ primarySkill, onBack, onSubmit }) => {
  const [secondarySkills, setSecondarySkills] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState({});
  const [searchQuery, setSearchQuery] = useState('');

  const skillsMap = {
    "Programming Languages": [
      { id: 1, name: "Java" },
      { id: 2, name: "Python" },
      { id: 3, name: "C" },
      { id: 4, name: "C++" },
      { id: 5, name: "C#" },
      { id: 6, name: "Go" },
      { id: 7, name: "JavaScript" },
      { id: 8, name: "TypeScript" },
      { id: 9, name: "Ruby" },
      { id: 10, name: "PHP" },
      { id: 11, name: "HTML" },
      { id: 12, name: "CSS" },
      { id: 13, name: "SASS" },
      { id: 14, name: "Bootstrap" },
      { id: 15, name: "React" },
      { id: 16, name: "Angular" },
      { id: 17, name: "Vue.js" },
      { id: 18, name: "Node.js" },
      { id: 19, name: "Express.js" },
      { id: 20, name: "Spring Boot" },
      { id: 21, name: "Django" },
      { id: 22, name: "Flask" },
      { id: 23, name: "Ruby on Rails" }
    ],
    "Databases": [
      { id: 24, name: "SQL" },
      { id: 25, name: "MySQL" },
      { id: 26, name: "PostgreSQL" },
      { id: 27, name: "MongoDB" },
      { id: 28, name: "Redis" },
      { id: 29, name: "Oracle DB" }
    ],
    "Cloud Platforms": [
      { id: 30, name: "AWS" },
      { id: 31, name: "Azure" },
      { id: 32, name: "GCP" },
      { id: 33, name: "Google Cloud" }
    ],
    "DevOps": [
      { id: 34, name: "Docker" },
      { id: 35, name: "Kubernetes" },
      { id: 36, name: "Jenkins" },
      { id: 37, name: "Terraform" },
      { id: 38, name: "CI/CD" }
    ],
    "Testing Tools": [
      { id: 39, name: "Selenium" },
      { id: 40, name: "JUnit" },
      { id: 41, name: "TestNG" },
      { id: 42, name: "Cypress" },
      { id: 43, name: "Postman" },
      { id: 44, name: "REST Assured" }
    ],
    "Frameworks": [
      { id: 45, name: "Spring" },
      { id: 46, name: "Spring Boot" },
      { id: 47, name: "Ruby on Rails" },
      { id: 48, name: "Angular" },
      { id: 49, name: "React" },
      { id: 50, name: "JSF" },
      { id: 51, name: "Struts" },
      { id: 52, name: "Hibernate" }
    ],
    "Architecture": [
      { id: 53, name: "Microservices" },
      { id: 54, name: "Event-Driven Architecture" },
      { id: 55, name: "Circuit Breaker" }
    ],
    "Project Management": [
      { id: 56, name: "Agile" },
      { id: 57, name: "Scrum" },
      { id: 58, name: "Kanban" },
      { id: 59, name: "JIRA" },
      { id: 60, name: "Confluence" }
    ],
    "AI/ML Tools": [
      { id: 61, name: "Machine Learning" },
      { id: 62, name: "Deep Learning" },
      { id: 63, name: "TensorFlow" },
      { id: 64, name: "PyTorch" },
      { id: 65, name: "NLP" },
      { id: 66, name: "Computer Vision" },
      { id: 67, name: "OpenCV" },
      { id: 68, name: "Pandas" },
      { id: 69, name: "NumPy" },
      { id: 70, name: "Matplotlib" },
      { id: 71, name: "Seaborn" },
      { id: 72, name: "Scikit-Learn" }
    ]
  };

  // Generate years options dynamically (1–30)
  const yearsOptions = Array.from({ length: 30 }, (_, i) => i + 1);

  useEffect(() => {
    if (primarySkill?.name && skillsMap[primarySkill.name]) {
      setSecondarySkills(skillsMap[primarySkill.name]);
    } else {
      setSecondarySkills([]);
    }
  }, [primarySkill]);

  const handleSkillChange = (skillId, isChecked) => {
    setSelectedSkills(prev => ({
      ...prev,
      [skillId]: isChecked ? { expertise: '', years: '' } : null
    }));
  };

  const handleExpertiseChange = (skillId, expertise) => {
    setSelectedSkills(prev => ({
      ...prev,
      [skillId]: { ...prev[skillId], expertise }
    }));
  };

  const handleYearsChange = (skillId, years) => {
    setSelectedSkills(prev => ({
      ...prev,
      [skillId]: { ...prev[skillId], years: parseInt(years) }
    }));
  };

  const handleSubmit = () => {
    const invalid = Object.entries(selectedSkills).some(
      ([, data]) => data && (!data.expertise || !data.years)
    );

    if (invalid) {
      alert("Please select both proficiency and years of experience for all chosen skills.");
      return;
    }

    const skillsData = Object.entries(selectedSkills)
      .filter(([_, data]) => data !== null)
      .map(([skillId, data]) => ({
        secondarySkillId: parseInt(skillId),
        expertiseLevel: data.expertise,
        yearsOfExperience: data.years
      }));

    onSubmit({
      primarySkillId: primarySkill.id,
      skills: skillsData
    });
  };

  const handleSearch = (e) => setSearchQuery(e.target.value.toLowerCase());

  const filteredSkills = [...secondarySkills].filter(skill =>
    skill.name.toLowerCase().includes(searchQuery)
  );

  return (
    <div className="skill-form">
      <h2>Select skills for {primarySkill.name}</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search secondary skills..."
          value={searchQuery}
          onChange={handleSearch}
        />
      </div>

      <div className="secondary-skills">
        {filteredSkills.map(skill => (
          <div key={skill.id} className="secondary-skill">
            <label className="skill-label">
              <input
                type="checkbox"
                checked={!!selectedSkills[skill.id]}
                onChange={(e) => handleSkillChange(skill.id, e.target.checked)}
              />
              {skill.name}
            </label>

            {selectedSkills[skill.id] && (
              <div className="skill-details-container">
                <div className="skill-details">
                  {/* Proficiency dropdown */}
                  <select
                    value={selectedSkills[skill.id].expertise}
                    onChange={(e) => handleExpertiseChange(skill.id, e.target.value)}
                  >
                    <option value="" disabled>Select Proficiency</option>
                    <option value="BEGINNER">Beginner</option>
                    <option value="INTERMEDIATE">Intermediate</option>
                    <option value="EXPERT">Expert</option>
                  </select>

                  {/* Years dropdown */}
                  <select
                    value={selectedSkills[skill.id].years}
                    onChange={(e) => handleYearsChange(skill.id, e.target.value)}
                  >
                    <option value="" disabled>Select Years</option>
                    {yearsOptions.map(year => (
                      <option key={year} value={year}>
                        {year === 30 ? "30+" : year}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="form-actions">
        <button onClick={onBack}>Discard</button>
        <button onClick={handleSubmit}>Done</button>
      </div>
    </div>
  );
};

export default SkillForm;
