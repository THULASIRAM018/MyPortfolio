import { useState } from 'react';

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories = [
    {
      category: 'Programming',
      color: 'from-pink-400 to-pink-500',
      skills: [
        { name: 'Python', level: 88 },
        { name: 'Java', level: 72 },
        { name: 'C', level: 70 },
        { name: 'JavaScript', level: 80 },
      ],
    },
    {
      category: 'Artificial Intelligence',
      color: 'from-teal-400 to-cyan-500',
      skills: [
        { name: 'Generative AI', level: 85 },
        { name: 'Prompt Engineering', level: 82 },
        { name: 'AI Agents (Agentic AI)', level: 80 },
        { name: 'NLP Fundamentals', level: 76 },
        { name: 'LLMs', level: 82 },
        { name: 'RAG', level: 80 },
      ],
    },
    {
      category: 'Web Development',
      color: 'from-yellow-400 to-yellow-500',
      skills: [
        { name: 'HTML', level: 88 },
        { name: 'CSS', level: 84 },
        { name: 'React.js', level: 82 },
        { name: 'Node.js', level: 78 },
        { name: 'Express.js', level: 78 },
        { name: 'FastAPI', level: 80 },
      ],
    },
    {
      category: 'Cloud & DevOps',
      color: 'from-green-400 to-green-500',
      skills: [
        { name: 'AWS EC2', level: 85 },
        { name: 'AWS S3 (Hosting & Replication)', level: 84 },
        { name: 'AWS IAM', level: 80 },
        { name: 'Security Groups & MFA', level: 80 },
        { name: 'Lambda & Serverless', level: 78 },
        { name: 'EBS, EFS & Elastic IP', level: 76 },
        { name: 'CloudFormation', level: 74 },
        { name: 'Lightsail', level: 72 },
      ],
    },
    {
      category: 'Databases',
      color: 'from-rose-400 to-red-500',
      skills: [
        { name: 'MongoDB', level: 78 },
        { name: 'SQL', level: 76 },
        { name: 'SQLite', level: 75 },
      ],
    },
    {
      category: 'Tools, Services & Concepts',
      color: 'from-blue-400 to-sky-500',
      skills: [
        { name: 'Git & GitHub', level: 84 },
        { name: 'VS Code', level: 88 },
        { name: 'Tableau', level: 72 },
        { name: 'Excel', level: 78 },
        { name: 'Amazon SNS', level: 72 },
        { name: 'Amazon Lex', level: 70 },
        { name: 'REST APIs', level: 84 },
        { name: 'OOP & Data Structures', level: 78 },
        { name: 'Authentication', level: 76 },
        { name: 'API Development', level: 82 },
        { name: 'NFS', level: 70 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-green-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-gray-600 text-lg">Technologies I work with</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={catIndex}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.category}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="group"
                  >
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">{skill.name}</span>
                      <span
                        className={`text-sm font-bold transition-all ${
                          hoveredSkill === skill.name
                            ? `bg-gradient-to-r ${category.color} bg-clip-text text-transparent`
                            : 'text-gray-500'
                        }`}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${category.color} transition-all duration-1000 ease-out rounded-full`}
                        style={{
                          width: hoveredSkill === skill.name ? `${skill.level}%` : '0%',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">AI Tools & Assistants</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {['ChatGPT', 'Gemini AI', 'GitHub Copilot', 'Microsoft Copilot', 'DeepSeek', 'Bolt.ai', 'Prompt Libraries', 'Jupyter Notebooks'].map(
            (tech, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-xl p-4 text-center font-medium text-gray-700 hover:border-pink-300 hover:shadow-lg hover:scale-105 transition-all cursor-pointer"
              >
                {tech}
              </div>
            )
          )}
        </div>
        </div>
      </div>
    </section>
  );
}
