import { Router } from "express";
import { getMenuItems, getMenuItemById, createMenuItem, updateMenuItem, deleteMenuItem } from "../controller/menuController";

const router = Router();

router.get("/", getMenuItems);
router.post("/", createMenuItem);
router.get("/:id", getMenuItemById);
router.put("/:id", updateMenuItem);
router.delete("/:id", deleteMenuItem);

export default router;