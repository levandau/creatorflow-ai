import React from 'react';
import Card from '../../common/Card';
import Button from '../../common/Button';
import { User } from '../../../types';

interface AccountSettingsProps {
    user: User;
}

const AccountSettings: React.FC<AccountSettingsProps> = ({ user }) => {
    const inputStyles = "mt-1 block w-full rounded-lg border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 disabled:opacity-70 disabled:bg-slate-100 dark:disabled:bg-slate-800/50";

    return (
        <div className="space-y-6">
            <Card>
                <div className="flex items-center space-x-4">
                    <img src={user.avatar} alt="Profile" className="h-20 w-20 rounded-full" />
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{user.name}</h3>
                        <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
                        <div className="mt-2">
                             <Button variant="secondary">Change Picture</Button>
                        </div>
                    </div>
                </div>
            </Card>

            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Profile Information</h3>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Full Name
                        </label>
                        <input
                            id="name"
                            type="text"
                            defaultValue={user.name}
                            className={inputStyles}
                        />
                    </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                           Email Address
                        </label>
                        <input
                            id="email"
                            type="email"
                            defaultValue={user.email}
                            className={inputStyles}
                        />
                    </div>
                    <div className="flex justify-end">
                        <Button>Save Changes</Button>
                    </div>
                </form>
            </Card>

            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Password</h3>
                 <div className="flex justify-between items-center">
                    <p className="text-gray-600 dark:text-gray-400">Change your account password.</p>
                    <Button variant="secondary">Change Password</Button>
                 </div>
            </Card>

            <Card>
                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Account Information</h3>
                 <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">Current Plan:</span>
                        <span className="font-semibold text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900/50 px-2 py-0.5 rounded-full">{user.plan}</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">Member Since:</span>
                        <span className="font-medium text-gray-700 dark:text-gray-300">{new Date(user.joinDate).toLocaleDateString()}</span>
                    </div>
                 </div>
            </Card>
        </div>
    );
};

export default AccountSettings;
