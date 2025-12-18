import React, { useState, useRef, useEffect } from 'react';
import { Send, Download, User, Briefcase, GraduationCap, Award, Loader2, Code, Phone, Mail, Linkedin, MessageSquare, X } from 'lucide-react';
import ResumePreview from './ResumePreview';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

const conversationFlow = [
  { key: 'name', question: "Hello! I'm here to help you build a professional resume. Let's start with your full name." },
  { key: 'title', question: "Great. Now, what is the job title you're applying for?" },
  { key: 'email', question: "What's the best email address to reach you?" },
  { key: 'phone', question: "And your phone number?" },
  { key: 'linkedin', question: "Do you have a LinkedIn profile URL? If not, just say 'skip'." },
  
  { key: 'hasExperience', question: "Do you have any professional work experience? (yes/no)" },
  { key: 'expRole', question: "Let's add your experience. What was your Job Title?" },
  { key: 'expCompany', question: "Which Company did you work for?" },
  { key: 'expDuration', question: "What was the Duration? (e.g., Jan 2023 - Present)" },
  { key: 'expDescription', question: "What were your key responsibilities or achievements? (I'll format them for you)" },
  { key: 'addMoreExperience', question: "Do you want to add another experience? (yes/no)" },

  { key: 'educationDegree', question: "Let's move to Education. What is your Degree or Qualification?" },
  { key: 'educationStream', question: "What was your Field of Study? (e.g., Computer Science)" },
  { key: 'educationUniversity', question: "Which university or institution did you attend?" },
  { key: 'educationDuration', question: "And what was the duration? (e.g., 2020 - 2024)" },
  { key: 'addMoreEducation', question: "Do you want to add another education entry? (yes/no)" },

  { key: 'hasProjects', question: "Do you have any projects to showcase? (yes/no)" },
  { key: 'projName', question: "What is the Project Name?" },
  { key: 'projLink', question: "Do you have a link for this project? (e.g., GitHub URL or 'skip')" },
  { key: 'projDesc', question: "Give a brief description of the project. (I'll summarize it into 2 lines)" },
  { key: 'projTech', question: "What Technologies did you use? (comma separated)" },
  { key: 'addMoreProjects', question: "Do you want to add another project? (yes/no)" },

  { key: 'skills', question: "Finally, list some of your key skills. You can just separate them with commas." },
  { key: 'done', question: "Excellent! We have a solid first draft of your resume. You can review it on the right. Let me know if you need any other changes." }
];

const Builder = () => {
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [isAITyping, setIsAITyping] = useState(false);
  const [tempEducation, setTempEducation] = useState({});
  const [tempExperience, setTempExperience] = useState({});
  const [tempProject, setTempProject] = useState({});
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [atsScore, setAtsScore] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [previewScale, setPreviewScale] = useState(1);
  const [resumeData, setResumeData] = useState({
    name: 'Your Name',
    title: 'Job Title',
    email: 'email@example.com',
    phone: '123-456-7890',
    linkedin: '',
    summary: '',
    experience: [],
    education: [],
    projects: [],
    skills: []
  });

  const messagesEndRef = useRef(null);
  const resumeRef = useRef();

  useEffect(() => {
    // Start the conversation
    setMessages([{ text: conversationFlow[0].question, sender: 'ai' }]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    let score = 0;
    if (resumeData.name && resumeData.name !== 'Your Name') score += 10;
    if (resumeData.title && resumeData.title !== 'Job Title') score += 10;
    if (resumeData.email && resumeData.email !== 'email@example.com') score += 5;
    if (resumeData.phone && resumeData.phone !== '123-456-7890') score += 5;
    if (resumeData.linkedin) score += 5;
    if (resumeData.summary) score += 10;
    if (resumeData.experience && resumeData.experience.length > 0) score += 20;
    if (resumeData.education && resumeData.education.length > 0) score += 15;
    if (resumeData.skills && resumeData.skills.length > 0) score += 10;
    if (resumeData.projects && resumeData.projects.length > 0) score += 10;
    setAtsScore(score);
  }, [resumeData]);

  useEffect(() => {
    const calculateScale = () => {
      const screenWidth = window.innerWidth;
      if (screenWidth < 850) {
        setPreviewScale((screenWidth - 32) / 794); // 210mm approx 794px, 32px padding
        setPreviewScale((screenWidth - 48) / 794); // 210mm approx 794px, 48px padding for safety
      } else {
        setPreviewScale(1);
      }
    };
    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, []);

  const generateWithAI = async (prompt) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      return data.content;
    } catch (error) {
      console.error("AI Generation Error:", error);
      throw error;
    }
  };

  const processUserInput = async (input) => {
    const currentStage = conversationFlow[currentStep];
    let nextStep = currentStep + 1;

    // Update resume data based on the current question
    if (currentStage.key !== 'done' && input.toLowerCase() !== 'skip') {
      if (currentStage.key === 'expDescription') {
        setIsAITyping(true);
        let prompt = `
            You are an expert resume writer.
            Convert the following job description into 2-3 impactful, action-oriented bullet points for a resume.
            User Input: "${input}"
            Return ONLY a JSON object with a key 'responsibilities' containing an array of strings.
          `;

        try {
          const aiResponse = await generateWithAI(prompt);
          const jsonStart = aiResponse.indexOf('{');
          const jsonEnd = aiResponse.lastIndexOf('}');
          const jsonString = aiResponse.substring(jsonStart, jsonEnd + 1);
          const parsedData = JSON.parse(jsonString);
          
          const newExperience = { ...tempExperience, responsibilities: parsedData.responsibilities };
          setResumeData(prev => ({ ...prev, experience: [...prev.experience, newExperience] }));
          setTempExperience({});
        } catch (e) {
          console.error("Failed to parse AI response", e);
          const newExperience = { ...tempExperience, responsibilities: [input] };
          setResumeData(prev => ({ ...prev, experience: [...prev.experience, newExperience] }));
          setTempExperience({});
        }
        setIsAITyping(false);
      } else if (currentStage.key === 'skills') {
        const skillsArray = input.split(',').map(skill => skill.trim());
        setResumeData(prev => ({ ...prev, [currentStage.key]: skillsArray }));
      } else if (currentStage.key === 'educationDegree') {
        setTempEducation({ degree: input });
      } else if (currentStage.key === 'educationStream') {
        setTempEducation(prev => ({ ...prev, stream: input }));
      } else if (currentStage.key === 'educationUniversity') {
        setTempEducation(prev => ({ ...prev, university: input }));
      } else if (currentStage.key === 'educationDuration') {
        const newEducationEntry = { ...tempEducation, duration: input };
        setResumeData(prev => ({
          ...prev,
          education: [...prev.education, newEducationEntry]
        }));
        setTempEducation({});
      } else if (currentStage.key === 'expRole') {
        setTempExperience({ jobTitle: input });
      } else if (currentStage.key === 'expCompany') {
        setTempExperience(prev => ({ ...prev, company: input }));
      } else if (currentStage.key === 'expDuration') {
        setTempExperience(prev => ({ ...prev, duration: input }));
      } else if (currentStage.key === 'projName') {
        setTempProject({ projectName: input });
      } else if (currentStage.key === 'projLink') {
        const link = input.toLowerCase() === 'skip' ? '' : input;
        setTempProject(prev => ({ ...prev, link }));
      } else if (currentStage.key === 'projDesc') {
        setIsAITyping(true);
        const prompt = `
            You are an expert resume writer.
            Rewrite the following project description into exactly 2 professional, impactful sentences.
            User Input: "${input}"
            Return ONLY a JSON object with a key 'description' containing the string.
          `;
        try {
          const aiResponse = await generateWithAI(prompt);
          const jsonStart = aiResponse.indexOf('{');
          const jsonEnd = aiResponse.lastIndexOf('}');
          const jsonString = aiResponse.substring(jsonStart, jsonEnd + 1);
          const parsedData = JSON.parse(jsonString);
          setTempProject(prev => ({ ...prev, description: parsedData.description }));
        } catch (e) {
          setTempProject(prev => ({ ...prev, description: input }));
        }
        setIsAITyping(false);
      } else if (currentStage.key === 'projTech') {
        const techArray = input.split(',').map(t => t.trim());
        const newProject = { ...tempProject, technologies: techArray };
        setResumeData(prev => ({ ...prev, projects: [...prev.projects, newProject] }));
        setTempProject({});
      } else if (currentStage.key === 'title') {
        setResumeData(prev => ({ ...prev, title: input }));
        setIsAITyping(true);
        const prompt = `
            You are an expert resume writer.
            Write a professional, concise resume summary for a "${input}".
            Return ONLY a JSON object with a key 'summary' containing the string.
            Example: {"summary": "Experienced ${input} with..."}
          `;
        try {
          const aiResponse = await generateWithAI(prompt);
          if (aiResponse) {
            const jsonStart = aiResponse.indexOf('{');
            const jsonEnd = aiResponse.lastIndexOf('}');
            if (jsonStart !== -1 && jsonEnd !== -1) {
              const jsonString = aiResponse.substring(jsonStart, jsonEnd + 1);
              const parsedData = JSON.parse(jsonString);
              setResumeData(prev => ({ ...prev, summary: parsedData.summary }));
            } else {
              const cleanText = aiResponse.replace(/^["']|["']$/g, '').trim();
              setResumeData(prev => ({ ...prev, summary: cleanText }));
            }
          }
        } catch (e) {
          console.error("Failed to generate summary from title", e);
        }
        setIsAITyping(false);
      } else {
        setResumeData(prev => ({ ...prev, [currentStage.key]: input }));
      }
    }

    // Handle Branching Logic
    if (currentStage.key === 'hasExperience') {
      if (input.toLowerCase().trim().includes('no')) {
        nextStep = conversationFlow.findIndex(step => step.key === 'educationDegree');
        setResumeData(prev => ({ ...prev, experience: [] }));
      } else {
        nextStep = conversationFlow.findIndex(step => step.key === 'expRole');
      }
    } else if (currentStage.key === 'addMoreExperience') {
      if (input.toLowerCase().trim().includes('yes')) {
        nextStep = conversationFlow.findIndex(step => step.key === 'expRole');
      } else {
        nextStep = conversationFlow.findIndex(step => step.key === 'educationDegree');
      }
    } else if (currentStage.key === 'addMoreEducation') {
      if (input.toLowerCase().trim().includes('yes')) {
        nextStep = conversationFlow.findIndex(step => step.key === 'educationDegree');
      } else {
        nextStep = conversationFlow.findIndex(step => step.key === 'hasProjects');
      }
    } else if (currentStage.key === 'hasProjects') {
      if (input.toLowerCase().trim().includes('no')) {
        nextStep = conversationFlow.findIndex(step => step.key === 'skills');
        setResumeData(prev => ({ ...prev, projects: [] }));
      } else {
        nextStep = conversationFlow.findIndex(step => step.key === 'projName');
      }
    } else if (currentStage.key === 'addMoreProjects') {
      if (input.toLowerCase().trim().includes('yes')) {
        nextStep = conversationFlow.findIndex(step => step.key === 'projName');
      } else {
        nextStep = conversationFlow.findIndex(step => step.key === 'skills');
      }
    }

    // Ask the next question
    if (nextStep < conversationFlow.length) {
      setMessages(prev => [...prev, { text: conversationFlow[nextStep].question, sender: 'ai' }]);
      setCurrentStep(nextStep);
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!userInput.trim() || isAITyping) return;

    const newMessages = [...messages, { text: userInput, sender: 'user' }];
    setMessages(newMessages);
    setUserInput('');

    setTimeout(() => {
      processUserInput(userInput);
    }, 500);
  };

  const handleDownload = async () => {
    const element = resumeRef.current;
    if (!element) return;
    
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(element, {
        quality: 1.0,
        pixelRatio: 2, // Higher resolution for better PDF quality
        backgroundColor: '#ffffff'
      });

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const imgProps = pdf.getImageProperties(dataUrl);
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);

      // Add clickable links over the image
      const links = element.querySelectorAll('a');
      const scale = pdfWidth / element.offsetWidth;
      const elementRect = element.getBoundingClientRect();

      links.forEach(link => {
        const rect = link.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const x = (rect.left - elementRect.left) * scale;
          const y = (rect.top - elementRect.top) * scale;
          const w = rect.width * scale;
          const h = rect.height * scale;
          pdf.link(x, y, w, h, { url: link.href });
        }
      });

      pdf.save('resume.pdf');
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert(`Error generating PDF: ${error.message || "Unknown error"}`);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-full bg-[#00020f] text-white overflow-hidden print:h-auto print:overflow-visible relative">
      {/* Left Side: Chat Interface */}
      <div className={`fixed bottom-0 left-0 w-full h-[60vh] z-40 bg-[#00020f] border-t border-white/10 flex flex-col transition-transform duration-300 ease-in-out md:static md:h-full md:w-1/3 md:border-r md:border-t-0 md:translate-y-0 print:hidden ${showMobileChat ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="p-4 border-b border-white/10 bg-[#047cf8]/10">
          <h2 className="text-xl font-bold tracking-wider">AI Assistant</h2>
          <p className="text-xs text-gray-400">Building your resume...</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-700">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-[#047cf8] text-white rounded-br-none' : 'bg-white/10 text-gray-200 rounded-bl-none'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isAITyping && <div className="flex justify-start"><div className="bg-white/10 p-3 rounded-2xl rounded-bl-none"><Loader2 className="animate-spin" size={20} /></div></div>}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-white/10 bg-[#00020f]">
          <form onSubmit={handleSendMessage}>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Type your answer..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#047cf8] transition-colors"
                disabled={isAITyping || currentStep >= conversationFlow.length - 1}
              />
              <button type="submit" disabled={isAITyping || currentStep >= conversationFlow.length - 1} className="bg-[#047cf8] hover:bg-[#0361c4] p-3 rounded-xl transition-colors disabled:opacity-50">
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right Side: Preview */}
      <div className="w-full h-full md:w-2/3 flex flex-col bg-gray-100 text-black relative print:w-full">
        {/* Toolbar */}
        <div className="h-auto md:h-16 bg-white border-b flex flex-col md:flex-row items-center justify-between p-4 md:px-6 shadow-sm z-10 print:hidden gap-4 md:gap-0">
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-4">
            <span className="font-bold text-gray-700 hidden sm:inline">Live Preview</span>
            <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
              <span className="text-sm text-gray-500 font-medium">ATS Score:</span>
              <span className={`font-bold ${atsScore >= 80 ? 'text-green-600' : atsScore >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                {atsScore}/100
              </span>
            </div>
            <select 
              value={selectedTemplate} 
              onChange={(e) => setSelectedTemplate(e.target.value)}
              className="bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
            >
              <option value="classic">Classic</option>
              <option value="modern">Modern</option>
              <option value="compact">Compact</option>
              <option value="professional">Professional</option>
              <option value="creative">Creative</option>
              <option value="latex">LaTeX</option>
            </select>
          </div>
          <button onClick={handleDownload} disabled={isDownloading} className="flex items-center gap-2 bg-[#047cf8] text-white px-4 py-2 rounded-lg hover:bg-[#0361c4] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed">
            {isDownloading ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />}
            {isDownloading ? 'Generating...' : 'Download PDF'}
          </button>
        </div>

        {/* Resume Paper */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 bg-gray-500/10 print:p-0 print:overflow-visible">
          <div 
            className="w-[210mm] mx-auto shadow-2xl rounded-lg overflow-hidden print:shadow-none print:mx-0 print:w-full bg-white origin-top-left transition-transform duration-200"
            style={{ transform: `scale(${previewScale})` }}
          >
            <div ref={resumeRef} className="w-full min-h-[297mm]">
              <ResumePreview key={selectedTemplate} resumeData={resumeData} templateId={selectedTemplate} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Chat Toggle */}
      <button
        onClick={() => setShowMobileChat(!showMobileChat)}
        className="md:hidden fixed bottom-6 right-6 z-50 bg-[#047cf8] text-white p-3 rounded-full shadow-lg hover:bg-[#0361c4] transition-all print:hidden"
      >
        {showMobileChat ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};

export default Builder;