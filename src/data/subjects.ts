export interface Subject {
  id: string;
  name: string;
  category: string;
}

export const subjects: Subject[] = [
  { id: '1', name: 'Mathematics', category: 'Science' },
  { id: '2', name: 'Physics', category: 'Science' },
  { id: '3', name: 'Chemistry', category: 'Science' },
  { id: '4', name: 'Biology', category: 'Science' }
];

// Helper function to get subject by ID
export const getSubjectById = (id: string): Subject | undefined => {
  return subjects.find(subject => subject.id === id);
};

// Helper function to get subject by name
export const getSubjectByName = (name: string): Subject | undefined => {
  return subjects.find(subject => subject.name === name);
};

// Helper function to get subject color
export const getSubjectColor = (subjectName: string): string => {
  const colors: { [key: string]: string } = {
    'Mathematics': '#3b82f6',
    'Physics': '#10b981',
    'Chemistry': '#ef4444',
    'Biology': '#8b5cf6'
  };
  return colors[subjectName] || '#6b7280';
}; 