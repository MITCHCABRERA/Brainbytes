import { jest } from "@jest/globals";

jest.unstable_mockModule("../services/message.service.js", () => ({
  createMessage: jest.fn(),
  findMessagesByChatId: jest.fn(),
  findAllMessages: jest.fn(),
}));

jest.unstable_mockModule("../services/chat.service.js", () => ({
  findChatsByUserId: jest.fn(),
}));

const messageService = await import("../services/message.service.js");
const chatService = await import("../services/chat.service.js");
const messageController = await import("../controllers/message.controller.js");

const mockResponse = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("Message Controller", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should create a message successfully", async () => {
    const req: any = {
      params: {
        id: "chat123",
      },
      body: {
        text: "Hello AI",
      },
      user: {
        userId: "user123",
      },
    };

    const res = mockResponse();
    const next = jest.fn();

    const mockResult = {
      userMessage: { text: "Hello AI", sender: "user" },
      aiMessage: { text: "Hello, how can I help?", sender: "ai" },
      category: "general",
    };

    (messageService.createMessage as jest.Mock).mockResolvedValue(mockResult);

    await messageController.createMessage(req, res, next);

    expect(messageService.createMessage).toHaveBeenCalledWith(
      "Hello AI",
      "chat123",
      "user123",
    );
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(mockResult);
  });

  it("should find messages by chat ID", async () => {
    const req: any = {
      params: {
        id: "chat123",
      },
      user: {
        userId: "user123",
      },
    };

    const res = mockResponse();
    const next = jest.fn();

    const mockMessages = [
      { text: "Hi", sender: "user" },
      { text: "Hello", sender: "ai" },
    ];

    (messageService.findMessagesByChatId as jest.Mock).mockResolvedValue(
      mockMessages,
    );

    await messageController.findMessagesByChatId(req, res, next);

    expect(messageService.findMessagesByChatId).toHaveBeenCalledWith(
      "chat123",
      "user123",
    );
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      messages: mockMessages,
    });
  });

  it("should find all messages", async () => {
    const req: any = {};
    const res = mockResponse();
    const next = jest.fn();

    const mockMessages = [{ text: "Test message" }];

    (messageService.findAllMessages as jest.Mock).mockResolvedValue(
      mockMessages,
    );

    await messageController.findAllMessages(req, res, next);

    expect(messageService.findAllMessages).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      messages: mockMessages,
    });
  });

  it("should find chats by user ID", async () => {
    const req: any = {
      user: {
        userId: "user123",
      },
    };

    const res = mockResponse();
    const next = jest.fn();

    const mockChats = [{ _id: "chat123", title: "Test Chat" }];

    (chatService.findChatsByUserId as jest.Mock).mockResolvedValue(mockChats);

    await messageController.findChatsByUserId(req, res, next);

    expect(chatService.findChatsByUserId).toHaveBeenCalledWith("user123");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      data: mockChats,
    });
  });
});