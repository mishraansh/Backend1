import express from "express";
import Thread from "./models/Thread.js"
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

dotenv.config();
const app = express();
const PORT = 8000;
app.use(express.json());
app.use(cors());
// Routes

// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};

app.get("/test", async (req, res) => {
    try {
        const thread = new Thread({
            threadId: uuidv4(),
            title: "New Thread",
        });
        const response = await thread.save();
        res.json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "An error occurred while creating the thread." });
    }
});

app.get("/thread", async (req, res) => {
    try {
        const threads = await Thread.find({}).sort({ createdAt: -1 });
        res.json(threads);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "An error occurred while fetching threads." });
    }
});
app.get("/thread/:threadId", async (req, res) => {
    const { threadId } = req.params;
    try {
        const thread = await Thread.findOne({ threadId });
        if (!thread) {
            return res.status(404).json({ error: "Thread not found." });
        }
        res.json(thread.messages);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "An error occurred while fetching the thread messages." });
    }
});
app.post("/thread/:threadId", async (req, res) => {
    const { threadId } = req.params;
    try {
        const deletedthread = await Thread.findOneAndDelete({ threadId });
        if(!deletedthread) {
            return res.status(404).json({ error: "Thread not found." });
        }
        res.status(200).json({ success : "Thread deleted successfully." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "An error occurred while deleting the thread." });
    }
});
app.post("/chat", async (req, res) => {
    const { threadId, message } = req.body;
    if (!threadId || !message) {
        return res.status(400).json({ error: "Thread ID and message are required." });
    }
    try {
        const thread = await Thread.findOne({ threadId });
        if (!thread) {
            thread = new Thread({
                threadId,
                title: message,
                messages: [{ role: "user", content: message }],

            });
        } else {
            thread.messages.push({ role: "user", content: message });
        }
        const assistantReply = await getOpenAIResponse(message);
        thread.messages.push({ role: "assistant", content: assistantReply });
        await thread.save();
        res.json({ reply: assistantReply });
       
    } catch (error) {
        console.error(error);
    }
});





app.listen(PORT, async () => {
    console.log(`Server running on ${PORT}`);
    await connectDB();
});








