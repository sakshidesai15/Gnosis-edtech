/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'products'
  | 'franchise'
  | 'investors'
  | 'blog'
  | 'contact';

export interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  features?: string[];
  iconName: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  experience: string;
  bio: string;
  avatarUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  snippet: string;
  content: string;
  readTime: string;
  imageUrl: string;
}

export interface InquiryFormInput {
  name: string;
  email: string;
  phone: string;
  schoolName: string;
  city: string;
  message: string;
  interestType: 'erp' | 'lms' | 'stem' | 'space' | 'franchise' | 'consulting' | 'general';
  experienceYears?: string;
}

export interface InquiryRecord extends InquiryFormInput {
  id: string;
  date: string;
  status: 'Received' | 'Reviewed' | 'Contacted';
}

export interface ERPStats {
  admissionsCount: number;
  feeCollectionRate: number;
  attendanceRate: number;
  currentTerm: string;
  recentAlumniCount: number;
}
