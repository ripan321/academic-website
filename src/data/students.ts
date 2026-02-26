export const phdIntro = "Current PHD students in the Multimedia Analytics Group";

export const mastersIntro = "Current Master's students in the Multimedia Analytics Group";

export interface Student {
  name: string;
  year: string;
  focus: string;
  email: string;
}

export const phdStudents: Student[] = [
  {
    name: "John Doe",
    year: "4th Year",
    focus: "Video Understanding and Temporal Modeling",
    email: "john.doe@university.edu"
  },
  {
    name: "Alice Smith",
    year: "3rd Year",
    focus: "Multimodal Learning and Cross-Modal Retrieval",
    email: "alice.smith@university.edu"
  }
];

// Add this array
export const mastersStudents: Student[] = [
  {
    name: "Jeenashre",
    year: "2nd Year",
    focus: "Computer Vision and Object Detection",
    email: "jeenashre@university.edu"
  },
  {
    name: "Anupam",
    year: "1st Year",
    focus: "Machine Learning and Neural Networks",
    email: "anupam@university.edu"
  }
];