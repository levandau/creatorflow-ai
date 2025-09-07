import { User } from '../types';

const USERS_KEY = 'creatorflow-users';
const CURRENT_USER_KEY = 'creatorflow-current-user';

// Helper to get users from localStorage
const getUsers = (): User[] => {
    const usersJson = localStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
};

// Helper to save users to localStorage
const saveUsers = (users: User[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const register = (name: string, email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email.toLowerCase() === 'admin') {
                return reject(new Error('This email address is reserved.'));
            }
            const users = getUsers();
            if (users.some(user => user.email === email)) {
                return reject(new Error('An account with this email already exists.'));
            }

            const newUser: User = {
                name,
                email,
                password, // In a real app, this should be hashed
                plan: 'Free',
                joinDate: new Date().toISOString(),
                avatar: `https://i.pravatar.cc/150?u=${email}`,
                role: 'user',
            };

            users.push(newUser);
            saveUsers(users);
            
            // Return user object without password
            const { password: _, ...userToReturn } = newUser;
            resolve(userToReturn);
        }, 500);
    });
};

export const login = (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Hardcoded admin check
            if (email === 'admin' && password === '26021993') {
                const adminUser: User = {
                    name: 'Administrator',
                    email: 'admin',
                    plan: 'Premium',
                    joinDate: new Date().toISOString(),
                    avatar: `https://i.pravatar.cc/150?u=admin`,
                    role: 'admin',
                };
                localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(adminUser));
                resolve(adminUser);
                return;
            }

            const users = getUsers();
            const user = users.find(u => u.email === email);

            if (user && user.password === password) {
                const { password: _, ...userToReturn } = user;
                // Ensure role is set for existing users who might not have it
                const userWithRole = { ...userToReturn, role: 'user' as const };
                localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithRole));
                resolve(userWithRole);
            } else {
                reject(new Error('Invalid email or password.'));
            }
        }, 500);
    });
};

export const logout = (): Promise<void> => {
    return new Promise((resolve) => {
        localStorage.removeItem(CURRENT_USER_KEY);
        resolve();
    });
};

export const getCurrentUser = (): User | null => {
    const userJson = localStorage.getItem(CURRENT_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
};

export const getAllUsers = (): User[] => {
    // Return all users without their passwords for security
    return getUsers().map(u => {
        const { password, ...userWithoutPassword } = u;
        return userWithoutPassword;
    });
};