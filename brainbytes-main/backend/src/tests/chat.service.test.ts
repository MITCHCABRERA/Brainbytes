import { jest } from "@jest/globals";

jest.unstable_mockModule("../models/chat.model.js", () => ({
  default: {
    create: jest.fn(),
    findById: jest.fn(),
    find: jest.fn(),
  },
}));

const Chat = (await import("../models/chat.model.js")).default;
const chatService = await import("../services/chat.service.js");

describe("Chat Service", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should create a chat", async () => {
    const createChatDto = {
      title: "New Chat",
      lastActive: new Date(),
    };

    const userId = "user123";

    const mockCreatedChat = {
      _id: "chat123",
      ...createChatDto,
      userId,
    };

    (Chat.create as jest.Mock).mockResolvedValue(mockCreatedChat);

    const result = await chatService.createChat(createChatDto, userId);

    expect(Chat.create).toHaveBeenCalledWith({
      ...createChatDto,
      userId,
    });
    expect(result).toEqual(mockCreatedChat);
  });

  it("should find chat by ID", async () => {
    const mockChat = {
      _id: "chat123",
      title: "Test Chat",
    };

    (Chat.findById as jest.Mock).mockResolvedValue(mockChat);

    const result = await chatService.findChatById("chat123");

    expect(Chat.findById).toHaveBeenCalledWith("chat123");
    expect(result).toEqual(mockChat);
  });

  it("should find chats by user ID", async () => {
    const mockChats = [
      {
        _id: "chat123",
        title: "Chat 1",
      },
    ];

    const sortMock = jest.fn().mockResolvedValue(mockChats);

    (Chat.find as jest.Mock).mockReturnValue({
      sort: sortMock,
    });

    const result = await chatService.findChatsByUserId("user123");

    expect(Chat.find).toHaveBeenCalledWith({
      userId: "user123",
    });
    expect(sortMock).toHaveBeenCalledWith({
      lastActive: -1,
    });
    expect(result).toEqual(mockChats);
  });
});