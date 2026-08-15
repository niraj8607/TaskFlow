import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import type { TaskFormData } from "../types/TaskType";
import { useCreateTaskMutation, useGenerateTaskMutation, useGetTaskByIdMutation, useGetUsersQuery, useUpdateTaskMutation } from "../features/tasks/TaskApi";
import type { User } from "../types/AuthType";
import Image from "./Image";
import UserModel from "./UserModel";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { Loader2, Sparkles, Trash2 } from "lucide-react";

function CreateTask() {
  const { id } = useParams();
  const { register, handleSubmit, formState: { errors }, reset, setValue, getValues } = useForm<TaskFormData>({});
  const [checklistItems, setChecklistItems] = useState<{ title: string; isCompleted: boolean }[]>([]);
  const [newChecklistItem, setNewChecklistItem] = useState("");
  const [attachmentUrl, setAttachmentUrl] = useState<string[]>([]);
  const [newAttachmentUrl, setNewAttachmentUrl] = useState("");
  const [showUserModel, setShowUserModel] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User[]>([]);
  const { data } = useGetUsersQuery();
  const [getTaskById, { data: taskData }] = useGetTaskByIdMutation();
  const [createTask, { isLoading }] = useCreateTaskMutation();
  const [updateTask, { isLoading: isUpdating }] = useUpdateTaskMutation();
  const navigate = useNavigate();
  const [generateTask, { isLoading: isGenerating }] = useGenerateTaskMutation();
  const userMember = data?.usersWithCounts?.filter((user) => { return user.role === "user" });

  useEffect(() => {
    if (id) {
      getTaskById(id);
    }
  }, [id])

  useEffect(() => {
    if (taskData) {
      reset({
        title: taskData?.task.title,
        description: taskData.task.description,
        priority: taskData.task.priority,
        dueDate: taskData.task.dueDate?.split("T")[0],
        assignedTo: taskData.task.assignedTo?.map(u => u._id) || []
      });

      setSelectedUser(userMember?.filter(user => taskData.task.assignedTo.some(assignedUser => assignedUser._id === user._id)) || []);
      setChecklistItems(taskData.task.checkList || []);
      setAttachmentUrl(taskData.task.attachments || []);
    }
  }, [taskData])

  async function handleGenerate(text: string) {
    try {
      if (!text.trim()) {
        toast.error("Please enter a task title", {
          style: {
            color: "white",
            background: "#ef4444"
          }
        });
        return;
      }
      const res = await generateTask({ title: text }).unwrap();
      setValue("title", res.task.title || "");
      setValue("description", res.task.description || "");
      setValue("priority", res.task.priority || "Low");
      setChecklistItems(res.task.checkList || []);
    } catch (error) {
      toast.error("Failed to generate Task");
    }
  }

  const onSubmit = async (data: TaskFormData) => {
    const formData = {
      ...data,
      checkList: checklistItems,
      assignedTo: selectedUser.map(user => user._id),
      attachments: attachmentUrl,
    };
    try {
      // update task
      if (taskData) {
        const res = await updateTask({ id: taskData.task._id, task: formData }).unwrap();
        toast.success(res.message);
        navigate("/admin/manage-tasks");
        reset();
        setChecklistItems([]);
        setSelectedUser([]);
        setAttachmentUrl([]);
      } else {
        // create task
        const res = await createTask(formData).unwrap();
        toast.success(res.message);
        navigate("/admin/manage-tasks");
        reset();
        setChecklistItems([]);
        setSelectedUser([]);
        setAttachmentUrl([]);
      }
    } catch (error: any) {
      toast.error("Failed to create and update task", {
        style: {
          color: "white",
          background: "#ef4444"
        }
      });
    }
  };

  // Add checklist item
  const addChecklistItem = () => {
    if (newChecklistItem.trim()) {
      setChecklistItems([...checklistItems, { title: newChecklistItem, isCompleted: false }]);
      setNewChecklistItem("");
    }
  };

  // Remove checklist item
  const removeChecklistItem = (index: number) => {
    setChecklistItems(checklistItems.filter((_, i) => i !== index));
  };

  // Add attachment
  const addAttachment = () => {
    if (newAttachmentUrl.trim()) {
      setAttachmentUrl([...attachmentUrl, newAttachmentUrl]);
      setNewAttachmentUrl("");
    }
  };

  // Remove attachment
  const removeAttachment = (index: number) => {
    setAttachmentUrl(attachmentUrl.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Create New Task</h1>
        <p className="text-slate-400 text-sm mt-1">Fill in the details to create a task</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Title *
          </label>

          <div className="flex gap-2">
            <input
              type="text"
              {...register("title", { required: "Title is required" })}
              className="w-full px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50"
              placeholder="Enter task title"
            />

            <button
              type="button"
              disabled={isGenerating}
              onClick={() => handleGenerate(getValues("title"))}
              className="relative group flex items-center gap-2 px-4 py-2 bg-linear-to-tr from-indigo-600 via-violet-600 to-indigo-500 text-white rounded-lg cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-xs">Optimizing...</span>
                </>
              ) : (
                <>
                  <Sparkles
                    className="w-4 h-4 text-indigo-200 group-hover:rotate-12 transition-transform"
                  />
                  <span className="text-xs">AI Enhance</span>
                </>
              )}
            </button>
          </div>

          {errors.title && (
            <p className="text-rose-400 text-xs mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
          <textarea
            {...register("description")}
            rows={3}
            className="w-full px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50"
            placeholder="Enter task description"
          />
        </div>

        {/* Priority & Status Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Priority *</label>
            <select
              {...register("priority", { required: "Priority is required" })}
              className="w-full px-4 py-2 bg-slate-900 border border-white/10 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500/50"
            >
              <option value="">Select Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            {errors.priority && <p className="text-rose-400 text-xs mt-1">{errors.priority.message}</p>}
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Due Date *</label>
            <input
              type="date"
              {...register("dueDate", { required: "Due date is required" })}
              className="w-full px-4 py-2 bg-slate-900 border border-white/10 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-500/50"
            />
            {errors.dueDate && <p className="text-rose-400 text-xs mt-1">{errors.dueDate.message}</p>}
          </div>
        </div>

        {/* Assigned To */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Assigned To *</label>
          <button
            type="button"
            onClick={() => setShowUserModel(!showUserModel)}
            className="w-full px-4 py-2 bg-slate-900 border border-white/10 rounded-lg text-slate-100 hover:bg-slate-800/50 transition-colors"
          >
            {selectedUser.length > 0 ? <Image user={selectedUser || []} /> : "Assign task to"}
          </button>
          {showUserModel && <UserModel
            userMember={userMember!}
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
            setValue={(name, value) => setValue(name as "assignedTo", value)}
            setShowUserModel={setShowUserModel}
          />}
        </div>

        {/* Attachments */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Attachments *</label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={newAttachmentUrl}
              onChange={(e) => setNewAttachmentUrl(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAttachment())}
              className="flex-1 px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50"
              placeholder="Add attachment"
            />
            <button
              type="button"
              onClick={addAttachment}
              className="px-4 py-2 bg-indigo-500/20 text-indigo-400 rounded-lg hover:bg-indigo-500/30 transition-colors"
            >
              Add
            </button>
          </div>

          {attachmentUrl.length > 0 && (
            <div className="space-y-2">
              {attachmentUrl.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-slate-800/30 rounded-lg">
                  <span className="text-slate-300 text-sm">{item}</span>
                  <button
                    type="button"
                    onClick={() => removeAttachment(index)}
                    className="text-rose-400 hover:text-rose-300 text-sm"
                  >
                    <Trash2 className="w-4 h-4 cursor-pointer" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Checklist */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Checklist *</label>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={newChecklistItem}
              onChange={(e) => setNewChecklistItem(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addChecklistItem())}
              className="flex-1 px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50"
              placeholder="Add checklist item"
            />
            <button
              type="button"
              onClick={addChecklistItem}
              className="px-4 py-2 bg-indigo-500/20 text-indigo-400 rounded-lg hover:bg-indigo-500/30 transition-colors"
            >
              Add
            </button>
          </div>

          {checklistItems.length > 0 && (
            <div className="space-y-2">
              {checklistItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-slate-800/30 rounded-lg">
                  <span className="text-slate-300 text-sm">{item.title}</span>
                  <button
                    type="button"
                    onClick={() => removeChecklistItem(index)}
                    className="text-rose-400 hover:text-rose-300 text-sm"
                  >
                    <Trash2 className="w-4 h-4 cursor-pointer" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={isLoading || isUpdating}
            className="flex-1 px-6 py-2.5 bg-indigo-500 text-white rounded-lg font-medium hover:bg-indigo-600 transition-colors disabled:cursor-not-allowed"
          >
            {isLoading
              ? "Creating..."
              : isUpdating
                ? "Updating..."
                : taskData
                  ? "Update Task"
                  : "Create Task"}
          </button>
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-2.5 bg-slate-800/50 text-slate-300 rounded-lg font-medium hover:bg-slate-700/50 transition-colors border border-white/10"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateTask;