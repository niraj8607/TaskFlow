import ExcelJS from 'exceljs';
import { IUserExcelTask } from '../types/task.types';

export const generateUserExcelReport = async (users: IUserExcelTask) => {
    const Workbook = new ExcelJS.Workbook();
    const worksheet = Workbook.addWorksheet("Users");

    // Columns
    worksheet.columns = [
        { header: "ID", key: "id", width: 25 },
        { header: "User", key: "user", width: 30 },
        { header: "Total Tasks", key: "totalTasks", width: 20 },
        { header: "Completed Tasks", key: "completedTasks", width: 20 },
        { header: "Pending Tasks", key: "pendingTasks", width: 20 },
        { header: "In-Progress Tasks", key: "inProgressTasks", width: 20 },
    ];

    // Headers
    const headerRow = worksheet.getRow(1);

    headerRow.font = { bold: true };
    headerRow.alignment = { vertical: 'middle', horizontal: 'center' };

    // Data
    users.users.forEach(user => {
        worksheet.addRow({
            id: user._id,
            user: `${user.name} (${user.email})`,
            totalTasks: user.taskCount,
            completedTasks: user.completedTasks,
            pendingTasks: user.pendingTasks,
            inProgressTasks: user.inProgressTasks,
        });
    });

    return Workbook;
}