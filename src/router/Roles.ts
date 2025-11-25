export const rolePermissions: Record<string | number, string[]> = {
    1: ["/", "/permissions", "/users", "/users/:id", "/competencies", "/profile"],
    2: ["/", "/users", "/users/:id", "/profile"],
    3: ["/users", "/users/:id", "/profile"],
    editor: ["/users", "/users/:id", "/profile"],
    default: ["/profile"],
};
