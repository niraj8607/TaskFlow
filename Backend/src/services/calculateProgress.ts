export async function calculateProgress(checkList: any[]) {
    if (!checkList || checkList.length === 0) {
        return 0;
    }
    const completed = checkList.filter((item: any) => item.isCompleted).length;
    return Math.round((completed / checkList.length) * 100);
}