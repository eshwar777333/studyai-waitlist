import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistSignupSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Join waitlist endpoint
  app.post("/api/waitlist", async (req, res) => {
    try {
      const signupData = insertWaitlistSignupSchema.parse(req.body);
      
      // Check if email already exists
      const existingSignup = await storage.getWaitlistSignupByEmail(signupData.email);
      if (existingSignup) {
        return res.status(400).json({ 
          error: "This email is already on the waitlist" 
        });
      }
      
      const signup = await storage.createWaitlistSignup(signupData);
      res.status(201).json({ 
        message: "Successfully joined the waitlist!",
        signup: {
          id: signup.id,
          firstName: signup.firstName,
          email: signup.email
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Validation error", 
          details: error.errors 
        });
      }
      
      console.error("Waitlist signup error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get waitlist count
  app.get("/api/waitlist/count", async (_req, res) => {
    try {
      const count = await storage.getWaitlistCount();
      res.json({ count });
    } catch (error) {
      console.error("Get waitlist count error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
