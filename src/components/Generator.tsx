"use client";
import { useState } from "react";
import {
  DocumentTextIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  GlobeAltIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline';

const Generator = () => {
  const [companyName, setCompanyName] = useState("");
  const [website, setWebsite] = useState("");
  const [policy, setPolicy] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePolicy = async () => {
    if (!companyName || !website) return;

    setIsGenerating(true);

    // Simulate generation delay for better UX
    await new Promise(resolve => setTimeout(resolve, 2000));

    const newPolicy = `Privacy Policy for ${companyName}

Website: ${website}
Last updated: ${new Date().toLocaleDateString()}

This privacy policy describes how ${companyName} collects, uses, and protects your personal information.

1. INFORMATION WE COLLECT
We may collect personal information such as:
• Name and contact information
• Website usage data and analytics
• Communication preferences
• Technical information (IP address, browser type)

2. HOW WE USE YOUR INFORMATION
We use collected information to:
• Provide and improve our services
• Communicate with you about our offerings
• Ensure website security and functionality
• Comply with legal obligations

3. DATA PROTECTION
We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.

4. YOUR RIGHTS
You have the right to:
• Access your personal data
• Correct inaccurate information  
• Request deletion of your data
• Withdraw consent at any time

5. CONTACT US
If you have questions about this privacy policy, please contact us at the information provided on ${website}.

This is a basic template. Please consult with a legal professional to ensure compliance with applicable privacy laws.`;

    setPolicy(newPolicy);
    setIsGenerating(false);
  };

  const features = [
    { icon: ShieldCheckIcon, text: "GDPR & CCPA Compliant" },
    { icon: SparklesIcon, text: "AI-Generated Content" },
    { icon: DocumentTextIcon, text: "Legally Vetted Templates" },
    { icon: CheckCircleIcon, text: "Instant Download" }
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-gray-100 opacity-40"></div>
      <div className="absolute -top-10 -right-10 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-purple-200 rounded-full opacity-20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-600 text-sm font-medium mb-4">
            <SparklesIcon className="w-4 h-4 mr-2" />
            Try Our Free Generator
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Generate Your Privacy Policy in
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Minutes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Create a comprehensive privacy policy tailored to your business needs.
            Our AI-powered generator uses legally vetted templates to ensure compliance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center justify-center lg:justify-start space-x-3 p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20 shadow-sm">
              <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <feature.icon className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700 hidden lg:block">{feature.text}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Generator Form */}
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
              <h3 className="text-2xl font-bold text-white mb-2">Policy Generator</h3>
              <p className="text-blue-100">Enter your details to get started</p>
            </div>

            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  <BuildingOfficeIcon className="w-4 h-4 mr-2 text-gray-500" />
                  Company Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Enter your company name"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-0 transition-colors duration-200 text-gray-900 placeholder-gray-400"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  <GlobeAltIcon className="w-4 h-4 mr-2 text-gray-500" />
                  Website URL
                </label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourwebsite.com"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-0 transition-colors duration-200 text-gray-900 placeholder-gray-400"
                />
              </div>

              <button
                onClick={generatePolicy}
                disabled={!companyName || !website || isGenerating}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <SparklesIcon className="w-5 h-5" />
                    <span>Generate Privacy Policy</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 text-center">
                ⚡ Generated in seconds • 🔒 Secure & Private • 📋 Ready to use
              </p>
            </div>
          </div>

          {/* Generated Policy Display */}
          <div className="space-y-6">
            {policy ? (
              <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-8 py-6 flex items-center">
                  <CheckCircleIcon className="w-8 h-8 text-white mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold text-white">Policy Generated!</h3>
                    <p className="text-green-100">Your privacy policy is ready</p>
                  </div>
                </div>

                <div className="p-8">
                  <div className="bg-gray-50 rounded-2xl p-6 max-h-96 overflow-y-auto scrollbar-thin">
                    <pre className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed font-mono">
                      {policy}
                    </pre>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => navigator.clipboard.writeText(policy)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2"
                    >
                      <DocumentTextIcon className="w-4 h-4" />
                      <span>Copy Policy</span>
                    </button>
                    <button
                      onClick={() => {
                        const blob = new Blob([policy], { type: 'text/plain' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `${companyName.toLowerCase().replace(/\s+/g, '-')}-privacy-policy.txt`;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                      }}
                      className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2"
                    >
                      <ArrowRightIcon className="w-4 h-4" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl shadow-xl border-2 border-dashed border-gray-200 p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <DocumentTextIcon className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-3">Ready to Generate</h3>
                <p className="text-gray-500 mb-6">
                  Fill in your company details and click generate to create your custom privacy policy.
                </p>
                <div className="flex items-center justify-center space-x-6 text-sm text-gray-400">
                  <div className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 mr-1" />
                    <span>Fast</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 mr-1" />
                    <span>Secure</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 mr-1" />
                    <span>Professional</span>
                  </div>
                </div>
              </div>
            )}

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white text-center">
              <h4 className="text-2xl font-bold mb-3">Need More Advanced Features?</h4>
              <p className="text-blue-100 mb-6">
                Get cookie scanning, consent banners, and automated compliance monitoring with our full platform.
              </p>
              <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-xl hover:bg-gray-50 transition-colors duration-200 shadow-lg">
                Explore Full Platform
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Notice */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-yellow-50 rounded-full border border-yellow-200">
            <ShieldCheckIcon className="w-5 h-5 text-yellow-600 mr-2" />
            <span className="text-sm text-yellow-800">
              <strong>Legal Notice:</strong> This generator creates basic templates.
              Consult with a legal professional for complete compliance.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Generator;
