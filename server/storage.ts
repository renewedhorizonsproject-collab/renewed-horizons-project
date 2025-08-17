import { type User, type InsertUser, type BlogPost, type InsertBlogPost, type ContactMessage, type InsertContactMessage, type Donation, type InsertDonation } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;

  getContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;

  getDonations(): Promise<Donation[]>;
  createDonation(donation: InsertDonation): Promise<Donation>;
  getTotalDonations(): Promise<number>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private blogPosts: Map<string, BlogPost>;
  private contactMessages: Map<string, ContactMessage>;
  private donations: Map<string, Donation>;

  constructor() {
    this.users = new Map();
    this.blogPosts = new Map();
    this.contactMessages = new Map();
    this.donations = new Map();

    // Initialize with some sample blog posts
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const samplePosts: BlogPost[] = [
      {
        id: randomUUID(),
        title: "Land Clearing and Site Preparation Complete",
        excerpt: "We've successfully cleared trees and leveled our nearly 100-acre site near the Rio Grande River. The land is now ready for the next phase of development.",
        content: "After months of planning and preparation, we've completed the initial site preparation on our nearly 100-acre property near the Rio Grande River in Colorado. This marks an important first step in creating our tiny home community for individuals experiencing homelessness.\n\nOur team, with the help of local contractors and volunteers, has cleared the necessary trees while preserving the natural beauty of the area. We've carefully selected which trees to remove to create space for homes, roads, and community areas while maintaining privacy and the peaceful environment that will be so important for our future residents.\n\nThe land has been surveyed and leveled in key areas where we plan to build the first cluster of tiny homes. We've also identified the optimal locations for our community center, garden spaces, and the essential infrastructure we'll need.\n\nNow we're ready for our next major milestone: raising $100,000 to purchase the land for our community. This is our primary fundraising goal. Once the land is secured, all funds will go towards materials, septic, well, and other essential infrastructure.",
        imageUrl: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        date: new Date("2024-12-01")
      },
      {
        id: randomUUID(),
        title: "Our First Goal: $100,000 to Purchase Land",
        excerpt: "Our immediate priority is raising funds to purchase 100 acres of land. Every donation brings us closer to securing this vital resource for our community.",
        content: "With our vision set and our community ready, our most critical first step is acquiring the land. We need to raise $100,000 to purchase the 100-acre property that will serve as the foundation for our tiny home community.\n\nThis land, located near the Rio Grande River, offers a serene and accessible environment for our future residents. Securing it is paramount to the project's success. Once the land is purchased, all subsequent donations will be directed towards the essential infrastructure such as a well, septic systems, and the construction of the tiny homes themselves.\n\nWe are incredibly grateful for the $28,483 we have already received towards this goal. Your generosity is already making a significant impact. Help us reach our $100,000 target and take the crucial step in providing stable housing for those in need.",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        date: new Date("2024-11-15")
      },
      {
        id: randomUUID(),
        title: "Building Community Partnerships",
        excerpt: "We're establishing partnerships with local organizations to provide comprehensive support services for our future residents.",
        content: "While we prepare the physical infrastructure for our tiny home community, we're also building the network of support services that will help our residents succeed. Creating homes is just the first step - we want to create lasting pathways out of homelessness.\n\nWe're working closely with the Colorado Department of Human Services to develop case management services. Each resident will have access to personalized support plans that help them achieve their goals, whether that's finding employment, accessing healthcare, or developing life skills.\n\nOur partnership with the local community college will provide job training and educational opportunities right on-site. From construction and maintenance skills to computer literacy and financial planning, residents will have access to programs that build real-world skills.\n\nWe're also collaborating with regional healthcare providers to ensure mental health and addiction recovery services are available. We understand that homelessness is often connected to these challenges, and we want to provide comprehensive support.\n\nLocal employers have already expressed interest in hiring from our community, creating a pipeline from housing to employment. This holistic approach gives residents the best chance at achieving permanent housing and independence.\n\nThese partnerships cost nothing but create invaluable opportunities. They represent the community spirit that makes this project possible.",
        imageUrl: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        date: new Date("2024-10-30")
      }
    ];

    samplePosts.forEach(post => {
      this.blogPosts.set(post.id, post);
    });

    // Initialize with some sample donations to show progress toward $100,000 goal
    const sampleDonations: Donation[] = [
      {
        id: randomUUID(),
        amount: "5000.00",
        stripePaymentIntentId: "pi_sample_1",
        donorEmail: null,
        createdAt: new Date("2024-12-10")
      },
      {
        id: randomUUID(),
        amount: "2500.00",
        stripePaymentIntentId: "pi_sample_2", 
        donorEmail: null,
        createdAt: new Date("2024-12-08")
      },
      {
        id: randomUUID(),
        amount: "10000.00",
        stripePaymentIntentId: "pi_sample_3",
        donorEmail: null,
        createdAt: new Date("2024-12-05")
      },
      {
        id: randomUUID(),
        amount: "1500.00",
        stripePaymentIntentId: "pi_sample_4",
        donorEmail: null,
        createdAt: new Date("2024-12-03")
      },
      {
        id: randomUUID(),
        amount: "7500.00",
        stripePaymentIntentId: "pi_sample_5",
        donorEmail: null,
        createdAt: new Date("2024-11-28")
      },
      {
        id: randomUUID(),
        amount: "1983.00",
        stripePaymentIntentId: "pi_sample_6",
        donorEmail: null,
        createdAt: new Date("2024-11-25")
      }
    ];

    sampleDonations.forEach(donation => {
      this.donations.set(donation.id, donation);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const post: BlogPost = { 
      ...insertPost, 
      id,
      date: new Date()
    };
    this.blogPosts.set(id, post);
    return post;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      subject: insertMessage.subject || null,
      createdAt: new Date()
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getDonations(): Promise<Donation[]> {
    return Array.from(this.donations.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const id = randomUUID();
    const donation: Donation = {
      ...insertDonation,
      id,
      stripePaymentIntentId: insertDonation.stripePaymentIntentId || null,
      donorEmail: insertDonation.donorEmail || null,
      createdAt: new Date()
    };
    this.donations.set(id, donation);
    return donation;
  }

  async getTotalDonations(): Promise<number> {
    const donations = Array.from(this.donations.values());
    return donations.reduce((total, donation) => total + parseFloat(donation.amount), 0);
  }
}

export const storage = new MemStorage();