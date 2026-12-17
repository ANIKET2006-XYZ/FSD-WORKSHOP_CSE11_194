import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import Employee from "./Models/Employee.js";

dotenv.config();

const app = express();

const port = process.env.PORT || 3002;


// MIDDLEWARE

app.use(cors());

app.use(express.json());


// HOME ROUTE

app.get("/", (req, res) => {

    res.send("Employee Management System Running");

});


// ADD EMPLOYEE

app.post("/api/employees", async (req, res) => {

    try {

        const employee = await Employee.create(req.body);

        res.status(201).json({

            message: "Employee Added Successfully",
            employee: employee

        });

    }

    catch (error) {

        res.status(400).json({

            message: error.message

        });

    }

});


// GET ALL EMPLOYEES

app.get("/api/employees", async (req, res) => {

    try {

        const employees = await Employee.find();

        res.status(200).json(employees);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});


// SEARCH AND FILTER EMPLOYEES

app.get("/api/employees/filter", async (req, res) => {

    try {

        const filter = {};

        if (req.query.department) {
            filter.department = req.query.department;
        }

        if (req.query.designation) {
            filter.designation = req.query.designation;
        }

        if (req.query.status) {
            filter.status = req.query.status;
        }

        if (req.query.search) {

            filter.$or = [

                {
                    name: {
                        $regex: req.query.search,
                        $options: "i"
                    }
                },

                {
                    employeeId: {
                        $regex: req.query.search,
                        $options: "i"
                    }
                }

            ];

        }

        const employees = await Employee.find(filter);

        res.status(200).json(employees);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});


// GET SINGLE EMPLOYEE

app.get("/api/employees/:id", async (req, res) => {

    try {

        const employee = await Employee.findById(req.params.id);

        if (!employee) {

            return res.status(404).json({

                message: "Employee Not Found"

            });

        }

        res.status(200).json(employee);

    }

    catch (error) {

        res.status(400).json({

            message: error.message

        });

    }

});


// UPDATE EMPLOYEE

app.put("/api/employees/:id", async (req, res) => {

    try {

        const employee = await Employee.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!employee) {

            return res.status(404).json({

                message: "Employee Not Found"

            });

        }

        res.status(200).json({

            message: "Employee Updated Successfully",
            employee: employee

        });

    }

    catch (error) {

        res.status(400).json({

            message: error.message

        });

    }

});


// DELETE EMPLOYEE

app.delete("/api/employees/:id", async (req, res) => {

    try {

        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {

            return res.status(404).json({

                message: "Employee Not Found"

            });

        }

        res.status(200).json({

            message: "Employee Deleted Successfully"

        });

    }

    catch (error) {

        res.status(400).json({

            message: error.message

        });

    }

});


// START SERVER

connectDB()
.then(() => {

    app.listen(port, () => {

        console.log(`Server running on port ${port}`);

    });

})
.catch((error) => {

    console.log("Server startup failed:", error.message);

});
