
import React from 'react';
import { 
  Ruler, 
  MapPin, 
  Droplet, 
  Calendar, 
  Briefcase, 
  Heart
} from 'lucide-react';
import { PersonalInfo, TimelineItem, FamilyMember, Hobby } from './types';

export const PERSONAL_DETAILS: PersonalInfo[] = [
  { label: 'Age', value: '28 Years', icon: <Calendar className="w-5 h-5" /> },
  { label: 'Height', value: "5' 11\"", icon: <Ruler className="w-5 h-5" /> },
  { label: 'Religion', value: 'Islam (Sunni)', icon: <Heart className="w-5 h-5" /> },
  { label: 'Blood Group', value: 'B Positive (B+)', icon: <Droplet className="w-5 h-5" /> },
  { label: 'Current Location', value: 'Dhaka, Bangladesh', icon: <MapPin className="w-5 h-5" /> },
  { label: 'Occupation', value: 'Senior Software Engineer', icon: <Briefcase className="w-5 h-5" /> },
];

export const EDUCATION: TimelineItem[] = [
  {
    year: '2014 - 2018',
    title: 'B.Sc. in Computer Science',
    organization: 'University of Dhaka',
    description: 'Graduated with Distinction. Focused on Software Architecture and Distributed Systems.'
  },
  {
    year: '2012 - 2014',
    title: 'Higher Secondary Certificate (HSC)',
    organization: 'Notre Dame College, Dhaka',
    description: 'Completed in Science stream with GPA 5.00.'
  }
];

export const CAREER: TimelineItem[] = [
  {
    year: '2021 - Present',
    title: 'Senior Software Engineer',
    organization: 'TechBD Solutions',
    description: 'Leading the cloud infrastructure and web development teams for enterprise scale applications.'
  },
  {
    year: '2018 - 2021',
    title: 'Full Stack Developer',
    organization: 'Innovation Labs',
    description: 'Worked on various projects using React and Node.js with a focus on high performance.'
  }
];

export const FAMILY: FamilyMember[] = [
  { relation: 'Father', name: 'Md. Abdur Rahman', occupation: 'Retired Government Official' },
  { relation: 'Mother', name: 'Begum Fatema Zohra', occupation: 'Homemaker' },
  { relation: 'Brother', name: 'Arif Hossain', occupation: 'Banker' },
];

export const HOBBIES: Hobby[] = [
  { name: 'Traveling', color: 'bg-blue-100 text-blue-700' },
  { name: 'Photography', color: 'bg-purple-100 text-purple-700' },
  { name: 'Reading', color: 'bg-green-100 text-green-700' },
  { name: 'Cooking', color: 'bg-orange-100 text-orange-700' },
  { name: 'Gardening', color: 'bg-emerald-100 text-emerald-700' },
];

export const GALLERY_IMAGES = [
  'https://photos.app.goo.gl/ATnMTXrcpE4ZU3JP7?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1433086566086-5110bc4a02d6?auto=format&fit=crop&q=80&w=800',
];
