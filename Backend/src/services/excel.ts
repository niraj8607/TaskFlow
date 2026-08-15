import ExcelJS from 'exceljs';
import { IExcelTask } from '../types/task.types';

export const generateExcelReport = async (tasks: IExcelTask[]) => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Tasks");

    // Columns
    worksheet.columns = [
        { header: "ID", key: 'id', width: 25 },
        { header: "Title", key: 'title', width: 30 },
        { header: "Description", key: 'description', width: 50 },
        { header: "Assigned To", key: "assignedTo", width: 30 },
        { header: "Status", key: 'status', width: 15 },
        { header: "Priority", key: 'priority', width: 15 },
        { header: "Due Date", key: 'dueDate', width: 20 },
        { header: "Created At", key: 'createdAt', width: 20 },
        { header: "Updated At", key: 'updatedAt', width: 20 },
    ];

    // Header of tasks
    const headerRow = worksheet.getRow(1);

    headerRow.font = { bold: true };
    headerRow.alignment = { vertical: 'middle', horizontal: 'center' };

    // Data
    tasks.forEach(task => {
        worksheet.addRow({
            id: task._id,
            title: task.title,
            description: task.description,
            assignedTo: task.assignedTo
                ?.map((user: { name: string, email: string }) =>
                    typeof user === "object"
                        ? `${user.name} (${user.email})`
                        : user
                )
                .join(", "),
            status: task.status,
            priority: task.priority,
            dueDate: new Date(task.dueDate).toLocaleDateString(),
            createdAt: new Date(task.createdAt).toLocaleDateString(),
            updatedAt: new Date(task.updatedAt).toLocaleDateString(),
        })
    })

    return workbook;
}