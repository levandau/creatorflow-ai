
import React from 'react';
import Card from '../common/Card';

const PrivacyPolicy: React.FC = () => {
  return (
    <Card className="p-6 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Privacy Policy</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
        
        <div className="space-y-6 text-gray-700 dark:text-gray-300">
          <p>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
          <p>We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.</p>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">Collecting and Using Your Personal Data</h2>
          <p>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to, usage data.</p>
          <p>Usage Data is collected automatically when using the Service. It may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.</p>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">Use of Your Personal Data</h2>
          <p>The Company may use Personal Data for the following purposes: to provide and maintain our Service, including to monitor the usage of our Service, to manage Your Account, for the performance of a contract, to contact You, to provide You with news, special offers and general information about other goods, services and events which we offer.</p>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, You can contact us:</p>
          <ul className="list-disc list-inside ml-4">
              <li>By email: privacy@creatorflow.ai</li>
          </ul>
        </div>
      </div>
    </Card>
  );
};

export default PrivacyPolicy;
