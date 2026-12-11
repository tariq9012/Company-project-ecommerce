// Content for the Terms / Privacy / FAQs / Return Policy pages.
// `\n` inside a TOC label forces a line break (the design wraps some long titles).
// TODO: replace the overview text with the real per-section content from the backend/CMS.

const updated = 'March 1, 2023'

export const legalPages = {
  terms: {
    title: 'Terms & Conditions',
    updated,
    toc: [
      'Introduction',
      'Use of the Site',
      'Purchases & Payments',
      'Shipping & Delivery',
      'Returns & Exchanges',
      'Privacy & Security',
      'Intellectual Property',
      'Limitation of Liability',
      'User Responsibilities',
      'Governing Law',
      'Changes to the Terms',
      'Contact Information',
    ],
    paragraphs: [
      'These Terms & Conditions govern your use of the site and outline the rights and responsibilities of both the users and the company. By accessing the site, you agree to follow the guidelines regarding purchases, payments, shipping, and returns. We ensure that your privacy and data security are safeguarded, and we maintain strict policies on the protection and usage of personal information. All intellectual property on the site remains the sole property of the company and cannot be reproduced or used without prior permission.',
      'Additionally, the terms limit the company’s liability in the event of any issues or damages arising from the use of the site. Disputes will be handled under the governing law specified within the terms. Users will be informed of any changes or updates to these terms as needed, and the process for making such changes is also described. If you have any concerns or questions, our contact information is provided for further assistance.',
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    updated,
    toc: [
      'Introduction',
      'Information We Collect',
      'How We Use Your Information',
      'How We Share Your\nInformation',
      'Data Security',
      'Cookies and Tracking',
      'Technologies',
      'Your Data Rights',
      'Third-Party Links',
      'Data Retention',
      'Changes to the Privacy Policy',
      'Contact Information',
    ],
    paragraphs: [
      'Our Privacy Policy outlines how we collect, use, and protect your personal information when you engage with our services. We gather various types of information, such as personal details and usage data, to improve user experience and deliver tailored services. This policy also explains how we may share your information with trusted third parties and the steps we take to ensure your data is secure. Furthermore, we detail how cookies and other tracking technologies help us understand user behavior, enhance site functionality, and personalize content.',
      'We respect your privacy and are committed to safeguarding your data in compliance with relevant laws. You have rights over your personal information, including access, correction, or deletion requests, which we honor in accordance with applicable regulations. Our policy also explains how long we retain your data and the steps to take if you wish to opt out of certain data processing practices. For any questions or concerns regarding our privacy practices, we provide clear contact information for support.',
    ],
  },

  faqs: {
    title: 'FAQs',
    updated,
    toc: [
      '1. Account Terms',
      '2. Account Activation',
      '3. Shopify Rights',
      '4. Your Responsibilities.',
      '5. Payment of Fees and Taxes',
      '6. Confidentiality',
      '7. Limitation of Liability and\nIndemnification',
      '8. Intellectual Property and\nYour Materials',
    ],
    paragraphs: [
      'Welcome to Shopify! By signing up for a Shopify Account (as defined in Section 1) or by using any Shopify Services (as defined below), you are agreeing to be bound by the following terms and conditions (the "Terms of Service").',
      'As used in these Terms of Service, "we", "us", "our" and "Shopify" means the applicable Shopify Contracting Party (as defined in Section 13 below). and "you" means the Shopify User (if registering for or using a Shopify Service as an individual), or the business employing the Shopify User (if registering for or using a Shopify Service as a business) and any of its affiliates.',
      'Shopify provides a complete commerce platform that enables merchants to unify their commerce activities. Among other features, this platform includes a range of tools for merchants to build and customize online',
    ],
  },

  returns: {
    title: 'Return Policy',
    updated,
    toc: [
      '1. Policy',
      '2. Request',
      '3. Shopify Rights',
      '4. Your Responsibilities.',
      '5. Payment of Fees and Taxes',
      '6. Confidentiality',
      '7. Limitation of Liability and\nIndemnification',
      '8. Intellectual Property and\nYour Materials',
    ],
    // Same placeholder copy as the FAQs design.
    paragraphs: null,
  },
}
legalPages.returns.paragraphs = legalPages.faqs.paragraphs
