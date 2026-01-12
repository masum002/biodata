
export interface PersonalInfo {
  label: string;
  value: string;
  icon: React.ReactNode;
}

export interface TimelineItem {
  year: string;
  title: string;
  organization: string;
  description: string;
}

export interface FamilyMember {
  relation: string;
  name: string;
  occupation: string;
}

export interface Hobby {
  name: string;
  color: string;
}
