
import React, { useState } from 'react';
import Card from '../../common/Card';
import Button from '../../common/Button';
import Modal from '../../common/Modal';

interface PrivacyAndSecurityProps {
  onSelectView: (view: string) => void;
}

const PrivacyAndSecurity: React.FC<PrivacyAndSecurityProps> = ({ onSelectView }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="space-y-6">
                <Card>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Legal Documents</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <p className="text-gray-600 dark:text-gray-400">Read our terms of service.</p>
                            <a href="#" onClick={(e) => { e.preventDefault(); onSelectView('terms'); }}>
                                <Button variant="secondary">View Terms</Button>
                            </a>
                        </div>
                         <div className="flex justify-between items-center">
                            <p className="text-gray-600 dark:text-gray-400">Review our privacy policy.</p>
                             <a href="#" onClick={(e) => { e.preventDefault(); onSelectView('privacy'); }}>
                                <Button variant="secondary">View Policy</Button>
                            </a>
                        </div>
                    </div>
                </Card>

                <Card className="border-red-500/50 dark:border-red-500/30">
                    <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">Delete Account</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        Permanently delete your account and all of your content. This action is irreversible.
                    </p>
                    <div className="flex justify-end">
                        <Button
                            variant="secondary"
                            className="bg-red-600 hover:bg-red-700 text-white focus:ring-red-500"
                            onClick={() => setIsModalOpen(true)}
                        >
                            Delete My Account
                        </Button>
                    </div>
                </Card>
            </div>
            
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Confirm Account Deletion"
            >
                <p className="text-gray-600 dark:text-gray-400">
                    Are you absolutely sure you want to delete your account? All of your data, including projects and generated content, will be permanently removed. This action cannot be undone.
                </p>
                <div className="mt-6 flex justify-end space-x-2">
                    <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                    <Button
                        className="bg-red-600 hover:bg-red-700 text-white focus:ring-red-500"
                        onClick={() => setIsModalOpen(false)} // In a real app, this would trigger the deletion logic
                    >
                        Yes, Delete Account
                    </Button>
                </div>
            </Modal>
        </>
    );
};

export default PrivacyAndSecurity;