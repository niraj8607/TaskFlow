export const useRedirectPath = ({ role }: { role: "user" | "admin" }) => {
    return role === "user" ? "/user/dashboard" : "/admin/dashboard";
}