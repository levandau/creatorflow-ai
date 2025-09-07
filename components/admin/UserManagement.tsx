import React, { useState, useEffect } from 'react';
import { getAllUsers } from '../../services/authService';
import { User } from '../../types';
import Card from '../common/Card';

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    setUsers(getAllUsers());
  }, []);

  return (
    <div className="space-y-6">
        <Card>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">User Management</h1>
            <p className="mt-1 text-gray-500 dark:text-gray-400">A list of all users who have registered an account.</p>
        </Card>
        <Card>
            <div className="overflow-x-auto">
                <table className="w-full min-w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">User</th>
                            <th scope="col" className="px-6 py-3">Plan</th>
                            <th scope="col" className="px-6 py-3">Joined</th>
                            <th scope="col" className="px-6 py-3">Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.email} className="bg-white border-b dark:bg-dark-card dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    <div className="flex items-center">
                                        <img className="w-10 h-10 rounded-full" src={user.avatar} alt={`${user.name} avatar`} />
                                        <div className="pl-3">
                                            <div className="text-base font-semibold">{user.name}</div>
                                            <div className="font-normal text-gray-500">{user.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                     <span className="font-semibold text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900/50 px-2 py-0.5 rounded-full text-xs">
                                        {user.plan}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    {new Date(user.joinDate).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`capitalize px-2 py-0.5 rounded-full text-xs font-semibold ${user.role === 'admin' ? 'bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-300' : 'bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-300'}`}>
                                        {user.role || 'user'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {users.length === 0 && (
                <p className="text-center py-8 text-gray-500 dark:text-gray-400">No registered users found.</p>
            )}
        </Card>
    </div>
  );
};

export default UserManagement;
