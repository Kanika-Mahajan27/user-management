import { Request, Response } from "express";  
import { users } from "../db/users.db";
import { userSchema } from "../schems/user.schema";
import { object } from "zod";

let idCounter = 1;

//CREATE USER
export const createUser = (req: Request, res: Response) => {
    const validated = userSchema.parse(req.body);
    const newUser = {id:idCounter++, ...validated};
    users.push(newUser);
    res.status(201).json(newUser);
}

//GET USER (pagination + search)
export const getUsers = (req: Request, res: Response)=>{
    const{page = "1", limit="5", search=""} = req.query;
    let filtered = users.filter(user=>user.name.toLowerCase().includes((search as string).toLowerCase()) || user.email.toLowerCase().includes((search as string).toLowerCase()));
    
    filtered = filtered.sort((a, b) =>
        a.name.localeCompare(b.name)
    );
    const startIndex = (Number(page)-1)*Number(limit);
    const paginated = filtered.slice(startIndex, startIndex + Number(limit));
    res.json({
        page: Number(page),
        limit: Number(limit),
        total: filtered.length,
        data: paginated
    });
};

//GET USER BY ID
export const getUserById = (req: Request, res: Response)=>{
    const id = Number(req.params.id);
    const user = users.find(user=>user.id === id);
    if(!user){
        return res.status(404).json({message: "User not found"});
    }
    res.json(user);
};

//UPDATE USER
export const updateUser = (req: Request, res: Response)=>{
    const user = users.find(u=>u.id === Number(req.params.id));
    if(!user){
        return res.status(404).json({message: "User not found"});  
    }
    const validated = userSchema.partial().parse(req.body);
    Object.assign(user, validated);
    res.json({
        message: "User updated successfully",
        data: users
    });
}

// DELETE USER
export const deleteUser = (req: Request, res: Response) => {
  const index = users.findIndex(u => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "User not found" });

  users.splice(index, 1);
  res.json({
    message: "User deleted successfully",
    data: users
  });
};