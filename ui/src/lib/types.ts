export interface Company {
  name: string;
  website: string;
  blogs_repo_url: string;
  description: string;
}

export interface TargetAudience {
  icp: string;
  pain_points: string[];
  goals: string[];
}

export interface WritingStyleSection {
  tone: string;
  word_limit: number;
  guidelines: string[];
}

export interface WritingStyle {
  articles: WritingStyleSection;
  faqs: WritingStyleSection;
}

export interface SEO {
  search_engine: 'Google' | 'Bing';
}

export interface Infographics {
  count: number;
  style: string;
  instructions: string;
}

export interface WriterProfile {
  company: Company;
  target_audience: TargetAudience;
  writing_style: WritingStyle;
  seo: SEO;
  infographics: Infographics;
}

export interface ProfileListItem {
  name: string;
  fileName: string;
  company: string;
  website: string;
  searchEngine: string;
}

export interface Generator {
  writer_profile: string;
  primary_keyword: string;
  run_mode: 'automatic' | 'interactive';
}

export interface GeneratorListItem {
  name: string;
  fileName: string;
  writerProfile: string;
  primaryKeyword: string;
  runMode: string;
}

export const defaultProfile: WriterProfile = {
  company: {
    name: '',
    website: '',
    blogs_repo_url: '',
    description: '',
  },
  target_audience: {
    icp: '',
    pain_points: [''],
    goals: [''],
  },
  writing_style: {
    articles: {
      tone: 'professional yet approachable',
      word_limit: 2000,
      guidelines: [''],
    },
    faqs: {
      tone: 'concise and helpful',
      word_limit: 150,
      guidelines: [''],
    },
  },
  seo: {
    search_engine: 'Google',
  },
  infographics: {
    count: 2,
    style: 'minimal, clean design',
    instructions: '',
  },
};

export const defaultGenerator: Generator = {
  writer_profile: '',
  primary_keyword: '',
  run_mode: 'automatic',
};
