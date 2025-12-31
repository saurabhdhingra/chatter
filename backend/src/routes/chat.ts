import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { generateReply } from '../services/llm';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient({
    // In Prisma 7, config is often handled via prisma.config.ts
    // but if it fails to pick up, we can try to pass it specifically.
    // Actually, let's try to just use default and ensure env is loaded.
});
const messageSchema = z.object({
    message: z.string().min(1, "Message cannot be empty"),
    sessionId: z.string().optional(),
});

router.post('/message', async (req: Request, res: Response): Promise<void> => {
    try {
        const validation = messageSchema.safeParse(req.body);

        if (!validation.success) {
            res.status(400).json({ error: validation.error.issues[0].message });
            return;
        }

        const { message: userText, sessionId: providedSessionId } = validation.data;
        let sessionId = providedSessionId;
        let session;

        // fetch session or create new if not found
        if (sessionId) {
            session = await prisma.session.findUnique({
                where: { id: sessionId },
                include: { messages: { orderBy: { createdAt: 'asc' } } },
            });
            if (!session) {
                session = await prisma.session.create({
                    data: { messages: { create: [] } },
                    include: { messages: true }
                });
                sessionId = session.id;
            }
        } else {
            session = await prisma.session.create({
                data: { messages: { create: [] } },
                include: { messages: true }
            });
            sessionId = session.id;
        }

        // saveing user chat to db
        await prisma.message.create({
            data: {
                sessionId: sessionId!,
                role: 'user',
                content: userText,
            },
        });

        const history = session.messages.map((m: any) => ({ role: m.role, content: m.content }));
        const replyText = await generateReply(history, userText);

        // saving bot reply to db
        const aiMessage = await prisma.message.create({
            data: {
                sessionId: sessionId!,
                role: 'assistant',
                content: replyText,
            },
        });

        res.json({
            reply: replyText,
            sessionId: sessionId,
            messageId: aiMessage.id
        });

    } catch (error) {
        console.error("Chat Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// getting old chats for a session
router.get('/sessions/:id', async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    try {
        const session = await prisma.session.findUnique({
            where: { id },
            include: { messages: { orderBy: { createdAt: 'asc' } } }
        });

        if (!session) {
            res.status(404).json({ error: "Session not found" });
            return;
        }

        res.json(session);
    } catch (error) {
        console.error("Fetch Session Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

export default router;
