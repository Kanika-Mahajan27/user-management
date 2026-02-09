import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof ZodError) {

        const formattedErrors: Record<string, string> = {};

        err.issues.forEach(issue => {
            const field = issue.path[0] as string;

            // Only take first error per field
            if (!formattedErrors[field]) {
                formattedErrors[field] = issue.message;
            }
        });

        return res.status(400).json({
            message: "Validation Error",
            errors: formattedErrors
        });
    }
    res.status(500).json({ message: err.message || "Internal Server Error" });
};