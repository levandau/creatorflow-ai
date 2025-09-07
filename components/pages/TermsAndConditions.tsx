
import React from 'react';
import Card from '../common/Card';

const TermsAndConditions: React.FC = () => {
  return (
    <Card className="p-6 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Terms and Conditions</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
        
        <div className="space-y-6 text-gray-700 dark:text-gray-300">
          <p>Welcome to CreatorFlow AI. These terms and conditions outline the rules and regulations for the use of CreatorFlow AI's Website, located at this application.</p>
          <p>By accessing this website we assume you accept these terms and conditions. Do not continue to use CreatorFlow AI if you do not agree to take all of the terms and conditions stated on this page.</p>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">1. License</h2>
          <p>Unless otherwise stated, CreatorFlow AI and/or its licensors own the intellectual property rights for all material on CreatorFlow AI. All intellectual property rights are reserved. You may access this from CreatorFlow AI for your own personal use subjected to restrictions set in these terms and conditions.</p>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">2. User Responsibilities</h2>
          <p>You are responsible for the content you generate and for ensuring it does not violate any laws or third-party rights. We are not responsible for any user-generated content. You must not use this application for any unlawful purpose or to solicit others to perform or participate in any unlawful acts.</p>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">3. Acknowledgment</h2>
          <p>These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.</p>
          <p>Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.</p>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">Contact Us</h2>
          <p>If you have any questions about these Terms and Conditions, You can contact us:</p>
          <ul className="list-disc list-inside ml-4">
              <li>By email: contact@creatorflow.ai</li>
          </ul>
        </div>
      </div>
    </Card>
  );
};

export default TermsAndConditions;
