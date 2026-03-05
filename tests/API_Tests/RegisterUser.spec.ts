import { test, expect, APIRequestContext, APIResponse } from "@playwright/test";

interface LoginResponse {
  data: {
    token: string;
    userId?: string;
  };
}

interface RegisterUserResponse {
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
  };
}

test.describe("Register New User API Testing", () => {
  const baseUrl: string = "https://practice.expandtesting.com";
  let token: string;

  test.beforeAll(async ({ request }: { request: APIRequestContext }) => {
    const response: APIResponse = await request.post(`${baseUrl}/notes/api/users/register`, {
      headers: { "Content-Type": "application/json" },
      data: {
        email: "hello@abc.com",
        password: "Test@123",
      },
    });

    expect(response.status()).toBe(200);
    const responseBody: LoginResponse = await response.json();
    expect(responseBody.data.token).toBeTruthy();
    token = responseBody.data.token;
    console.log("Access Token:", token);
  });


  test("POST Request - Register User", async ({ request }: { request: APIRequestContext }) => {
    const response: APIResponse = await request.post(`${baseUrl}/notes/api/user/register`, {
      headers: {
        "x-auth-token": token,
        "Content-Type": "application/json",
      },
      data: {
    name: "HelloWorld1",
    email: "api@abcd.com",
      },
    });

    expect(response.status()).toBe(200);
    const responseBody: RegisterUserResponse = await response.json();
    console.log("User account created successfully", responseBody);
    expect(responseBody.message).toBe("User account created successfully");
  });
});
