import { jest } from "@jest/globals";

jest.unstable_mockModule("../services/auth.service.js", () => ({
  signUp: jest.fn(),
  signIn: jest.fn(),
  getUserById: jest.fn(),
}));

const authService = await import("../services/auth.service.js");
const authController = await import("../controllers/auth.controller.js");

const mockResponse = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("Auth Controller", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should register a user successfully", async () => {
    const req: any = {
      body: {
        firstName: "Test",
        lastName: "User",
        email: "test@example.com",
        password: "password123",
      },
    };

    const res = mockResponse();
    const next = jest.fn();

    (authService.signUp as jest.Mock).mockResolvedValue(undefined);

    await authController.signUp(req, res, next);

    expect(authService.signUp).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      response: "User created successfully",
    });
  });

  it("should login a user successfully", async () => {
    const req: any = {
      body: {
        email: "test@example.com",
        password: "password123",
      },
    };

    const res = mockResponse();
    const next = jest.fn();

    (authService.signIn as jest.Mock).mockResolvedValue("mock-token");

    await authController.signIn(req, res, next);

    expect(authService.signIn).toHaveBeenCalledWith(
      "test@example.com",
      "password123",
    );
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      response: "mock-token",
    });
  });

  it("should get current user successfully", async () => {
    const req: any = {
      user: {
        userId: "user123",
      },
    };

    const res = mockResponse();
    const next = jest.fn();

    const mockUser = {
      _id: "user123",
      firstName: "Test",
      email: "test@example.com",
    };

    (authService.getUserById as jest.Mock).mockResolvedValue(mockUser);

    await authController.getCurrentUser(req, res, next);

    expect(authService.getUserById).toHaveBeenCalledWith("user123");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      user: mockUser,
    });
  });
});