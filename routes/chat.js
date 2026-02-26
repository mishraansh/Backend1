// import express from "express"
// const router = express.Router();
// import Thread from "../models/Thread.js"
// import { v4 as uuidv4 } from "uuid";
// router.post("/test", async (req, res) => {
//     try {
//         const thread = new Thread({
//             threadId: uuidv4(),
//             title: "New Thread",
//         });
//         const response = await thread.save();
//         res.json(response);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "An error occurred while creating the thread." });
//     }
// });

// router.get("/thread", async (req, res) => {
//     try {
//         const threads = await Thread.find({}).sort({ createdAt: -1 });
//         res.json(threads);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "An error occurred while fetching threads." });
//     }
// });
// router.get("/thread/:threadId", async (req, res) => {
//     const { threadId } = req.params;
//     try {
//         const thread = await Thread.findOne({ threadId });
//         if (!thread) {
//             return res.status(404).json({ error: "Thread not found." });
//         }
//         res.json(thread.messages);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "An error occurred while fetching the thread messages." });
//     }
// });
// router.post("/thread/:threadId", async (req, res) => {
//     const { threadId } = req.params;
//     try {
//         const deletedthread = await Thread.findOneAndDelete({ threadId });
//         if(!deletedthread) {
//             return res.status(404).json({ error: "Thread not found." });
//         }
//         res.status(200).json({ success : "Thread deleted successfully." });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "An error occurred while deleting the thread." });
//     }
// });
// router.post("/chat", async (req, res) => {
//     const { threadId, message } = req.body;
//     if (!threadId || !message) {
//         return res.status(400).json({ error: "Thread ID and message are required." });
//     }
//     try {
//         const thread = await Thread.findOne({ threadId });
//         if (!thread) {
//             thread = new Thread({
//                 threadId,
//                 title: message,
//                 messages: [{ role: "user", content: message }],

//             });
//         } else {
//             thread.messages.push({ role: "user", content: message });
//         }
//         const assistantReply = getOpenAIResponse(message);
//     } catch (error) {
//         console.error(error);
//     }
// });



// export default router;

