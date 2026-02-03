import { Router, RequestHandler } from "express";
import { Employee } from "../models/Employee";
import { Department } from "../models/Department";
import { Attendance } from "../models/Attendance";
import { LeaveRequest } from "../models/LeaveRequest";
import { SalaryRecord } from "../models/SalaryRecord";
import { ITAccount } from "../models/ITAccount";
import { SystemAsset } from "../models/SystemAsset";

const router = Router();

// Delete all data from all collections
const clearAllData: RequestHandler = async (_req, res) => {
  try {
    await Promise.all([
      Employee.deleteMany({}),
      Department.deleteMany({}),
      Attendance.deleteMany({}),
      LeaveRequest.deleteMany({}),
      SalaryRecord.deleteMany({}),
      ITAccount.deleteMany({}),
      SystemAsset.deleteMany({}),
    ]);

    res.json({
      success: true,
      message: "All data cleared successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to clear data",
    });
  }
};

router.delete("/", clearAllData);

export { router as clearDataRouter };
