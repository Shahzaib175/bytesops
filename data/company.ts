export interface CompanyInfo {
  name: string;
  website: string;
  location: string;
  tagline: string;
  founder: {
    name: string;
    role: string;
    photo: string | null;
    linkedin: string;
    github: string;
  };
}

export const company: CompanyInfo = {
  name: "ByteOps",
  website: "https://bytesops.com",
  location: "Lahore, Pakistan — Working with teams worldwide",
  tagline: "Cloud Engineering • DevOps • DevSecOps",
  founder: {
    name: "Shahzaib Mehmood",
    role: "Founder & Lead Cloud Architect",
    photo: null, // Strictly text/typography-based profile
    linkedin: "https://www.linkedin.com/in/shahzaib-mehmood/",
    github: "https://github.com/Shahzaib175",
  },
};
