export interface Product {
  name: string;
  typeLabel: string;
  url: string;
  screenshot: string;
  description: string;
}

export interface SuiteData {
  slug: string;
  name: string;
  logo: string;
  tagline: string;
  subtitle: string;
  overview: string;
  accent: string;
  products: {
    website?: Product;
    webapp?: Product;
    mobile?: Product;
    secondaryMobile?: Product;
    blog?: Product;
  };
}

export const playogaSuite: SuiteData = {
  slug: 'playoga',
  name: 'Playoga Suite',
  logo: '/project-images/playoga-suite-logo.png',
  tagline: 'A connected digital wellness ecosystem',
  subtitle: 'Four unified products bridging brand marketing, web app portal, native mobile app, and content platform.',
  overview: 'Engineered for Dr. Bhavika Choradia, Playoga Suite integrates a public marketing portal, a private web subscription portal, an Android mobile application, and a blog platform into a seamless ecosystem.',
  accent: '#1E8E63',
  products: {
    website: {
      name: 'Playoga Marketing Website',
      typeLabel: 'Website',
      url: 'https://playoga.co.in',
      screenshot: '/project-images/playoga-landing.png',
      description: 'High-conversion editorial web presence built for course discovery and brand storytelling.'
    },
    webapp: {
      name: 'Playoga Web Application',
      typeLabel: 'Web App',
      url: 'https://app.playoga.co.in/',
      screenshot: '/project-images/playoga-web-app.png',
      description: 'Interactive student learning portal with authenticated sessions, live class streaming, and content access.'
    },
    mobile: {
      name: 'Playoga Mobile App',
      typeLabel: 'Android App',
      url: 'https://play.google.com/store/apps/details?id=com.playoga.mobile&pcampaignid=web_share',
      screenshot: '/project-images/playoga-app.jpg',
      description: 'Native mobile companion on the Google Play Store giving users on-the-go access to wellness routines.'
    },
    blog: {
      name: 'Playoga Content Platform',
      typeLabel: 'Blog Platform',
      url: 'https://blog.playoga.co.in/blog',
      screenshot: '/project-images/playoga-blog.png',
      description: 'SEO-driven articles and educational resources driving organic search growth.'
    }
  }
};

export const d360Suite: SuiteData = {
  slug: 'd360',
  name: 'D360 Suite',
  logo: '/project-images/D360-suite-logo.jpg',
  tagline: 'A connected security & manpower platform',
  subtitle: 'A corporate web platform paired with twin mobile applications for customer booking and captain operations.',
  overview: 'Designed for Bengaluru\'s PSARA-licensed security & manpower agency, D360 Suite powers operations across client requests, field officer dispatch, and corporate client relationship management.',
  accent: '#145A43',
  products: {
    website: {
      name: 'D360 Corporate Website',
      typeLabel: 'Corporate Website',
      url: 'https://d360manpower.com/',
      screenshot: '/project-images/d360-landing.png',
      description: 'Institutional web platform presenting security licenses, enterprise capabilities, and recruitment intake.'
    },
    mobile: {
      name: 'D360 Customer App',
      typeLabel: 'Customer App',
      url: 'https://play.google.com/store/apps/details?id=com.customer.d360&pcampaignid=web_share',
      screenshot: '/project-images/d350-customer-app.jpg',
      description: 'Mobile application allowing enterprise and residential clients to request and manage security personnel.'
    },
    secondaryMobile: {
      name: 'D360 Captain App',
      typeLabel: 'Captain App',
      url: 'https://play.google.com/store/apps/details?id=com.captain.d360&pcampaignid=web_share',
      screenshot: '/project-images/d360-captain-app.jpg',
      description: 'Field management app for security captains to track shifts, attendance, and emergency dispatches.'
    }
  }
};

export const additionalWork = [
  {
    name: 'Experts Groups',
    category: 'Education & Healthcare',
    url: 'https://expertsgroups.org',
    description: 'Digital presence for a network of education & healthcare institutions across India.'
  },
  {
    name: 'Omkar Study',
    category: 'Study Abroad Consultancy',
    url: 'https://omkar-study.vercel.app',
    description: 'Global education consultancy experience for international university admissions.'
  },
  {
    name: 'theHRx',
    category: 'HR & Workforce Tech',
    url: 'https://ilanding-theta.vercel.app',
    description: 'Corporate portal for talent acquisition and workforce performance management.'
  }
];
