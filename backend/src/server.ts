import express from "express";
import {z} from "zod";

const app = express();

const PORT = 5000;

const beneficiarySchema = z.object({
    name: z.string().trim().min(1, "Name is required"),
    age: z.number().int().positive("Age must be a positive number"),
    state: z.string().trim().min(1, "State is required"),
    digitalCentre: z.string().trim().min(1, "Digital Center is required")
})

// Middlewaare
app.use(express.json());
app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
})


// Route
app.get("/", (req, res) => {
    res.send("Welcome to Wootlab Backend");
});

// app.post creates an endpoint that handles beneficiary registration request
app.post("/api/beneficiaries", (req, res) => {
    const result = beneficiarySchema.safeParse(req.body);

    if (!result.success) {
        const formattedErrors = result.error.issues.map((error) => ({
            field: error.path[0],
            message: error.message
        }));

        return res.status(400).json({
            success: false,
            message: "validation failed",
            errors: formattedErrors,
            data: null
        })
    }

   

    const beneficiary = result.data;

    console.log(beneficiary);

    // res.status(201)sends HTTP status code 201
    // res.json sends a JSON response back to the frontend
    return res.status(201).json({
        success: true,
        message: "Beneficiary received successfully",
        data: result.data
    });
});

app.listen(PORT , () => {
    console.log(`Server is running on port ${PORT}`);
});