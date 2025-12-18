import React from 'react';
import { Phone, Mail, Linkedin, Link as LinkIcon } from 'lucide-react';

const templateStyles = {
  classic: {
    container: '!font-serif',
    header: 'text-center border-b pb-4 mb-6',
    name: 'text-3xl font-bold text-gray-800',
    title: 'text-lg text-gray-600',
    sectionTitle: 'text-xl font-bold text-gray-700 border-b pb-1 mb-2',
  },
  modern: {
    container: '!font-sans',
    header: 'text-left pb-4 mb-6',
    name: 'text-4xl font-extrabold text-gray-900 tracking-tight',
    title: 'text-md text-blue-600 font-semibold uppercase tracking-wider',
    sectionTitle: 'text-lg font-bold text-gray-800 uppercase tracking-widest border-b-2 border-gray-300 pb-2 mb-3',
  },
  compact: {
    container: '!font-sans text-xs',
    header: 'text-center pb-1 mb-2',
    name: 'text-2xl font-bold text-gray-800',
    title: 'text-sm text-gray-600',
    sectionTitle: 'text-md font-semibold text-gray-700 border-b pb-1 mb-2',
    spacing: 'mb-2',
    itemSpacing: 'mb-2',
  },
   professional: {
    container: '!font-serif',
    header: 'text-left border-b-4 border-blue-800 pb-4 mb-6',
    name: 'text-3xl font-bold text-blue-900',
    title: 'text-lg text-gray-700',
    sectionTitle: 'text-xl font-semibold text-blue-900 border-b border-blue-200 pb-1 mb-3',
  },
  creative: {
    container: '!font-mono',
    header: 'text-center py-4 mb-6 bg-gray-100 rounded-lg',
    name: 'text-3xl font-bold text-purple-700',
    title: 'text-lg text-gray-600 italic',
    sectionTitle: 'text-xl font-bold text-purple-800 text-center pb-1 mb-3',
  },
  latex: {
    container: '!font-serif text-gray-900 text-sm',
    header: 'flex justify-between items-start border-b-2 border-black pb-2 mb-3',
    name: 'text-2xl font-bold',
    title: 'text-md text-gray-700 mt-1',
    sectionTitle: 'text-sm font-bold uppercase tracking-widest border-b border-black pb-1 mt-3 mb-2',
    spacing: 'mb-3',
    itemSpacing: 'mb-3',
  },
};

const ResumePreview = ({ resumeData, templateId = 'classic' }) => {
  const { name, title, email, phone, linkedin, summary, experience, projects, education, skills } = resumeData;
  const styles = templateStyles[templateId] || templateStyles.classic;

  const formatLinkedIn = (url) => {
    if (!url) return null;
    const href = url.startsWith('http') ? url : `https://${url}`;
    const display = url.replace(/^(https?:\/\/)?(www\.)?/, '').replace(/\/$/, '');
    return (
      <div className="flex items-center gap-1">
        <Linkedin size={14} className="text-blue-700" />
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
          {display}
        </a>
      </div>
    );
  };

  // Special layout for LaTeX template
  if (templateId === 'latex') {
    return (
      <div className={`bg-white p-8 ${styles.container}`}>
        {/* LaTeX Header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.name}>{name}</h1>
            <p className={styles.title}>{title}</p>
          </div>
          <div className="text-right text-sm">
            <div className="flex items-center justify-end gap-1">
              <a href={`mailto:${email}`} className="hover:underline">{email}</a>
              <Mail size={14} />
            </div>
            <div className="flex items-center justify-end gap-1">
              <span>{phone}</span>
              <Phone size={14} />
            </div>
            <div>{formatLinkedIn(linkedin)}</div>
          </div>
        </div>

        {/* Summary */}
        <div className={styles.spacing}>
          <h2 className={styles.sectionTitle}>Summary</h2>
          <p className="text-gray-700 text-sm">{summary}</p>
        </div>

        {/* Experience */}
        {experience && experience.length > 0 && (
          <div className={styles.spacing}>
            <h2 className={styles.sectionTitle}>Experience</h2>
            {experience.map((job, index) => (
              <div key={index} className={styles.itemSpacing}>
                <div className="flex justify-between font-bold">
                  <span>{job.jobTitle}</span>
                  <span>{job.duration}</span>
                </div>
                <div className="italic text-gray-700">{job.company}</div>
                <ul className="list-disc list-inside mt-1 text-sm text-gray-700">
                  {job.responsibilities && job.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <div className={styles.spacing}>
            <h2 className={styles.sectionTitle}>Projects</h2>
            {projects.map((proj, index) => (
              <div key={index} className={styles.itemSpacing}>
                <h3 className="font-bold text-md">{proj.projectName}</h3>
                {proj.link && (
                  <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline text-xs mb-1">
                    <LinkIcon size={12} />
                    {proj.link}
                  </a>
                )}
                <p className="text-sm text-gray-700 mt-1">{proj.description}</p>
                {proj.technologies && proj.technologies.length > 0 && (
                  <p className="text-sm text-gray-600 mt-1">
                    <span className="font-semibold">Technologies:</span> {proj.technologies.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        <div className={styles.spacing}>
          <h2 className={styles.sectionTitle}>Education</h2>
          {education.map((edu, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span className="font-bold">
                {edu.degree}
                {edu.stream && <span className="font-normal italic text-gray-700"> - {edu.stream}</span>}
              </span>
              <span className="text-gray-700">{edu.university}</span>
              <span className="text-gray-700">{edu.duration}</span>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <p className="text-sm text-gray-700">{skills.join(' • ')}</p>
        </div>
      </div>
    );
  }

  // Default layout for all other templates
  return (
    <div className={`bg-white p-8 ${styles.container}`}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.name}>{name}</h1>
        <p className={styles.title}>{title}</p>
        <div className="flex justify-center gap-x-4 text-sm mt-2 text-gray-500">
          <div className="flex items-center gap-1">
            <Mail size={14} />
            <a href={`mailto:${email}`} className="hover:underline">{email}</a>
          </div>
          <span>|</span>
          <div className="flex items-center gap-1">
            <Phone size={14} />
            <span>{phone}</span>
          </div>
          <span>|</span>
          <span>{formatLinkedIn(linkedin)}</span>
        </div>
      </div>

      {/* Summary */}
      <div className={styles.spacing || 'mb-6'}>
        <h2 className={styles.sectionTitle}>Summary</h2>
        <p className="text-gray-600 text-sm">{summary}</p>
      </div>

      {/* Experience */}
      {experience && experience.length > 0 && (
        <div className={styles.spacing || 'mb-6'}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          {experience.map((job, index) => (
            <div key={index} className={styles.itemSpacing || 'mb-4'}>
              <h3 className="font-bold text-md text-gray-800">{job.jobTitle}</h3>
              <div className="flex justify-between text-sm text-gray-600">
                <span>{job.company}</span>
                <span>{job.duration}</span>
              </div>
              <ul className="list-disc list-inside mt-1 text-sm text-gray-600">
                {job.responsibilities && job.responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className={styles.spacing || 'mb-6'}>
          <h2 className={styles.sectionTitle}>Projects</h2>
          {projects.map((proj, index) => (
            <div key={index} className={styles.itemSpacing || 'mb-4'}>
              <h3 className="font-bold text-md text-gray-800">{proj.projectName}</h3>
              {proj.link && (
                <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline text-xs mb-1">
                  <LinkIcon size={12} />
                  {proj.link}
                </a>
              )}
              <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
              {proj.technologies && proj.technologies.length > 0 && (
                <p className="text-sm text-gray-500 mt-1">
                  <span className="font-semibold">Technologies:</span> {proj.technologies.join(', ')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      <div className={styles.spacing || 'mb-6'}>
        <h2 className={styles.sectionTitle}>Education</h2>
        {education.map((edu, index) => (
          <div key={index} className={styles.itemSpacing || 'mb-2'}>
            <h3 className="font-bold text-md text-gray-800">
              {edu.degree}
              {edu.stream && <span className="font-normal text-gray-600"> in {edu.stream}</span>}
            </h3>
            <div className="flex justify-between text-sm text-gray-600">
              <span>{edu.university}</span>
              <span>{edu.duration}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div>
        <h2 className={styles.sectionTitle}>Skills</h2>
        <p className="text-sm text-gray-600">{skills.join(', ')}</p>
      </div>
    </div>
  );
};

export default ResumePreview;