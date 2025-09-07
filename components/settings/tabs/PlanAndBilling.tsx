
import React from 'react';
import Card from '../../common/Card';
import Button from '../../common/Button';
import { ArrowUpCircleIcon } from '@heroicons/react/24/solid';

const PlanAndBilling: React.FC = () => {
    const currentPlan: string = 'Pro';
    const subscriptionStatus = 'Active';

    const billingHistory = [
        { date: '2024-05-15', amount: '$19.00', plan: 'Pro Monthly', invoiceId: 'INV-003' },
        { date: '2024-04-15', amount: '$19.00', plan: 'Pro Monthly', invoiceId: 'INV-002' },
        { date: '2024-03-15', amount: '$10.00', plan: 'Free Trial Upgrade', invoiceId: 'INV-001' },
    ];

    return (
        <div className="space-y-6">
            {currentPlan !== 'Lifetime' && currentPlan !== 'Premium' && (
                <Card className="bg-primary-50 dark:bg-primary-900/30 border-primary-200 dark:border-primary-800/50">
                    <div className="flex items-center">
                        <ArrowUpCircleIcon className="h-10 w-10 text-primary-500 mr-4" />
                        <div>
                            <h3 className="text-lg font-semibold text-primary-800 dark:text-primary-200">Unlock More Power!</h3>
                            <p className="text-primary-700 dark:text-primary-300">Upgrade to Premium to access all features, including the Thumbnail Generator and Competitor Research tools.</p>
                        </div>
                         <a href="https://warriorplus.com" target="_blank" rel="noopener noreferrer" className="ml-auto">
                            <Button className="shrink-0">Upgrade Now</Button>
                        </a>
                    </div>
                </Card>
            )}

            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Plan</h3>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <div>
                        <span className="text-xl font-bold text-gray-800 dark:text-white">{currentPlan} Plan</span>
                        <p className="text-gray-500 dark:text-gray-400">
                            Status: <span className={`font-semibold ${subscriptionStatus === 'Active' ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>{subscriptionStatus}</span>
                        </p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        {currentPlan !== 'Lifetime' && <Button variant="secondary">Manage Subscription</Button>}
                    </div>
                </div>
            </Card>

            <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Billing History</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Date</th>
                                <th scope="col" className="px-6 py-3">Plan</th>
                                <th scope="col" className="px-6 py-3">Amount</th>
                                <th scope="col" className="px-6 py-3">Invoice</th>
                            </tr>
                        </thead>
                        <tbody>
                            {billingHistory.map((item) => (
                                <tr key={item.invoiceId} className="bg-white border-b dark:bg-dark-card dark:border-gray-700">
                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{item.date}</td>
                                    <td className="px-6 py-4">{item.plan}</td>
                                    <td className="px-6 py-4">{item.amount}</td>
                                    <td className="px-6 py-4">
                                        <a href="#" className="font-medium text-primary-600 dark:text-primary-500 hover:underline">Download</a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default PlanAndBilling;
