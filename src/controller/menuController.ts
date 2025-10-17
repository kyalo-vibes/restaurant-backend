import { Request, Response } from "express";
import { menuRepository } from "../repository/menuRepository";
import { MenuItem } from "../entity/MenuItem";

// Get all menu items
export const getMenuItems = async (req: Request, res: Response) => {
    try {
        const items = await menuRepository.find();
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: "Error fetching menu items", error });
    }
};

// Create a menu item
export const createMenuItem = async (req: Request, res: Response) => {
    try {
        const { name, description, price, available } = req.body;
        const item = menuRepository.create({ name, description, price, available });
        await menuRepository.save(item);
        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ message: "Error creating menu item", error });
    }
};

// Get a menu item by ID
export const getMenuItemById = async (req: Request, res: Response) => {
    try {
        const item = await menuRepository.findOneBy({ id: Number(req.params.id) });
        if (!item) return res.status(404).json({ message: "Menu item not found"});
        res.status(200).json(item);
    } catch(error) {
        res.status(500).json({ message: "Error fetching menu item", error });
    }
};

// Update a menu item
export const updateMenuItem = async (req: Request, res: Response) => {
    try {
        const item = await menuRepository.findOneBy({ id: Number(req.params.id) });
        if (!item) return res.status(404).json({ message: "Menu item not found"});

        menuRepository.merge(item, req.body);
        const updatedItem = await menuRepository.save(item);
        res.status(200).json(updatedItem);
    } catch(error) {
        res.status(500).json({ message: "Error updating menu item", error });
    }
};

// Delete a menu item
export const deleteMenuItem = async (req: Request, res: Response) => {
    try {
        const result = await menuRepository.delete(req.params.id);
        if (result.affected === 0) return res.status(404).json({ message: "Menu item not found"});
        res.json({ message: "Menu item deleted successfully" });
    } catch(error) {
        res.status(500).json({ message: "Error deleting menu item", error });
    }
};
