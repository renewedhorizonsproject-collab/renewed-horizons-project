import { type User, type InsertUser, type BlogPost, type InsertBlogPost, type ContactMessage, type InsertContactMessage } from "@shared/schema";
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
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private blogPosts: Map<string, BlogPost>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.users = new Map();
    this.blogPosts = new Map();
    this.contactMessages = new Map();
    
    // Initialize with some sample blog posts
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const samplePosts: BlogPost[] = [
      {
        id: randomUUID(),
        title: "Foundation Work Begins",
        excerpt: "We've started laying the foundations for our first five tiny homes. The concrete work is progressing smoothly thanks to your generous donations.",
        content: "Today marks a significant milestone in our Colorado Tiny Homes Initiative. After months of planning and preparation, we've officially broken ground on our first cluster of tiny homes. The foundation work for five homes is now underway, and we couldn't be more excited about this progress.\n\nThanks to the incredible generosity of our donors, we've been able to purchase all the necessary concrete, rebar, and foundation materials. Local contractors have volunteered their time to help with the specialized foundation work, ensuring that each home will have a solid, level base that will last for decades.\n\nThe foundations are being built to accommodate our sustainable design, with provisions for plumbing lines and electrical conduits. Each foundation includes proper drainage and insulation to keep the homes comfortable year-round in Colorado's varying climate.",
        imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        date: new Date("2024-03-15")
      },
      {
        id: randomUUID(),
        title: "Solar System Installation",
        excerpt: "The solar panels have arrived! Our team is installing the renewable energy systems that will power the entire tiny home community.",
        content: "We're thrilled to announce that our solar energy systems have arrived and installation is underway! This represents a major step toward creating a truly sustainable community for our residents.\n\nEach tiny home will be equipped with a 3kW solar panel system, providing enough clean energy to power all basic needs including lighting, heating, cooling, and small appliances. The systems include battery storage to ensure power availability even during cloudy days or at night.\n\nOur solar installation was made possible through a combination of donor contributions and a partnership with a local renewable energy company that provided the systems at cost. This sustainable approach will keep ongoing utility costs minimal for residents while reducing our environmental impact.",
        imageUrl: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        date: new Date("2024-03-08")
      },
      {
        id: randomUUID(),
        title: "Community Partnerships",
        excerpt: "We've partnered with local organizations to provide support services, job training, and mental health resources for our future residents.",
        content: "Building homes is just the beginning of our mission. We believe that creating lasting change requires a comprehensive support system, which is why we've been working hard to establish partnerships with local service organizations.\n\nWe're proud to announce partnerships with several key organizations: the Colorado Department of Human Services for case management support, the local community college for job training programs, and a regional healthcare network for mental health and addiction services.\n\nThese partnerships ensure that our residents will have access to the resources they need to rebuild their lives successfully. From job placement assistance to counseling services, we're creating a true pathway out of homelessness, not just temporary shelter.\n\nAdditionally, we're working with local employers who have committed to providing job opportunities for our residents, helping create a complete support ecosystem.",
        imageUrl: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        date: new Date("2024-02-28")
      }
    ];

    samplePosts.forEach(post => {
      this.blogPosts.set(post.id, post);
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
      createdAt: new Date()
    };
    this.contactMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
