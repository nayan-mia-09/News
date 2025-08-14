import express from "express";
const router = express.Router();

// import * as UsersController from "../app/controllers/UsersController.js";
import * as UsersController from "../controllers/UsersController.js";
import AuthMiddleware from "../middlewares/AuthMiddleware.js";
import { createNews, deleteNews, getAllNews, getNewsById, updateNews } from "../controllers/newsController.js";

router.post("/register", UsersController.registerController);
router.post("/login", UsersController.loginController);
router.get("/read-user", AuthMiddleware, UsersController.readUserController);


// News Router/

// Create a news article
router.post("/news/createnews", createNews);

// Get all published news articles
router.get('/news/getallnews', getAllNews);

// Get a single article by ID
router.get('/news/getnews:id', getNewsById);

// Update an article by ID
router.put('/news/editnews:id', updateNews);

// Delete an article by ID
router.delete('/news/deletnews:id', deleteNews);


export default router;