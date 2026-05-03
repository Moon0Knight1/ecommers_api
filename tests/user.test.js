const request = require("supertest");
const AppDataSource = require("../src/db");
const app = require("../src/index");

describe("POST /users Integration Test", () => {

    beforeAll(async () => {

        process.env.NODE_ENV = "test";

        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
        }
    });

    afterAll(async () => {

        const repo = AppDataSource.getRepository("User");

        await repo.delete({
            email: "azlanQureshi@example.com"
        });

        await AppDataSource.destroy();
    });

    test("should create user and store in database", async () => {

        const response = await request(app)
            .post("/users")
            .send({
                name: "Test User",
                email: "azlanQureshi@example.com",
                password: "123456"
            });

        expect(response.statusCode).toBe(201);

        const repo = AppDataSource.getRepository("User");

        const user = await repo.findOne({
            where: {
                email: "azlanQureshi@example.com"
            }
        });

        expect(user).not.toBeNull();
        expect(user.email).toBe("azlanQureshi@example.com");
    });
});