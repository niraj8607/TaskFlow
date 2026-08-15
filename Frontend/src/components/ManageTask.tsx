import { useAuth } from "../context/AuthContext"
import { useGetTasksQuery, useGetUserTaskQuery } from "../features/tasks/TaskApi";
import UnionManageTask from "./UnionManageTask";

function ManageTask() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  // skip query if not admin
  const { data: adminData, isLoading: adminLoader } = useGetTasksQuery(undefined, {
    skip: !isAdmin
  });

  // skip query if not user
  const { data: userData, isLoading: userLoader } = useGetUserTaskQuery(undefined, {
    skip: isAdmin
  });

  return (
    <>
      {isAdmin ? <UnionManageTask role={isAdmin} data={adminData!} loader={adminLoader} /> : <UnionManageTask role={isAdmin} data={userData!} loader={userLoader} />}
    </>
  )
}

export default ManageTask