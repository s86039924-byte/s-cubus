import React from 'react';
import './terms.css';

const sections = [
  {
    id: 'intro',
    title: 'Introduction',
    content: [
      `Welcome to S-CUBUS. By enrolling in any of our coaching programs (JEE, NEET, Foundation, or Olympiad), you (the "Student" or "Parent/Guardian") agree to abide by the terms and conditions outlined in this document.`,
      `These terms constitute a legally binding agreement between you and S-CUBUS. Please read them carefully. Enrollment in the institute implies full acceptance of these terms, including our policies on fees, attendance, and conduct.`,
    ],
  },
  {
    id: 'eligibility',
    title: 'Eligibility & Admission',
    content: [
      `Admission to S-CUBUS courses is granted based on academic qualification, entrance test performance, and completion of required documentation.`,
      `Academic Qualification: Students must have successfully cleared their previous grade from a recognized board.`,
      `Entrance Test: Qualification in the S-CUBUS Entrance & Scholarship Test (SEST) is mandatory for select batches.`,
      `Documentation: Submission of valid ID proof, previous mark sheets, and passport-size photographs is required at the time of admission.`,
    ],
  },
  {
    id: 'fees',
    title: 'Fee Structure & Payment',
    content: [
      `Fees for all courses are payable in advance or according to the specific installment plan chosen at the time of admission.`,
      `Important Payment Guidelines: Cheques/Drafts should be made in favor of "S-CUBUS Education Pvt Ltd".`,
      `Late payment of installments will attract a penalty of 2% per week on the outstanding amount.`,
      `GST and other taxes are applicable as per government norms and are additional to the course fee.`,
    ],
  },
  {
    id: 'scholarship',
    title: 'Scholarship Policy',
    content: [
      `S-CUBUS offers merit-based scholarships based on SEST results, board exam performance, or previous competitive exam ranks.`,
      `Scholarships are applicable only on the Tuition Fee component, and non-academic fees remain payable in full.`,
      `If a student discontinues the course midway, the scholarship will be revoked and fees recalculated on the standard non-scholarship fee structure.`,
      `Scholarships are valid only for the academic session they are granted for and cannot be carried forward.`,
    ],
  },
  {
    id: 'refund',
    title: 'Refund & Cancellation',
    content: [
      `We maintain a strict refund policy to ensure fair allocation of resources.`,
      `Before batch commencement: Refund of registration fee only.`,
      `Within 15 days of start: 25% of total course fee deduction applies.`,
      `After 15 days: No refund granted.`,
      `Refund requests must be submitted in writing to the administrative office. Processing takes up to 30 working days.`,
    ],
  },
  {
    id: 'code',
    title: 'Code of Conduct',
    content: [
      `Students are expected to attend classes regularly and maintain minimum 85% attendance.`,
      `Respect faculty, staff, and peers. Bullying or harassment will lead to disciplinary action without refund.`,
      `Use the institute's digital resources strictly for educational purposes. Sharing credentials is prohibited.`,
      `Maintain the cleanliness and property of the institute. Any damage will be recovered from the student.`,
    ],
  },
  {
    id: 'ip',
    title: 'Intellectual Property',
    content: [
      `All study materials, including books, notes, test papers, online lectures, and software provided by S-CUBUS, are the exclusive intellectual property of the institute.`,
      `Strict prohibition against copying, distributing, selling, or uploading these materials to third-party platforms. Violators will face legal action.`,
    ],
  },
  {
    id: 'liability',
    title: 'Limitation of Liability',
    content: [
      `While S-CUBUS strives to provide the highest quality education, we do not guarantee specific results (ranks/marks) as success depends on individual effort.`,
      `The institute shall not be liable for any indirect, incidental, or consequential damages arising out of unforeseen circumstances such as natural disasters, pandemics, or government regulations.`,
      `Under such events, the institute will make reasonable efforts to continue education through online modes.`,
    ],
  },
];

const Terms: React.FC = () => {
  return (
    <div className="terms-page">
      <section className="terms-hero">
        <div className="hero-path">
          <span>Home / Legal / Terms and Conditions</span>
          <button className="download-btn">
            Download PDF
            <span className="material-symbols-outlined">file_download</span>
          </button>
        </div>
        <div className="hero-title-group">
          <h1>Terms and Conditions</h1>
          <p>Last Updated: October 24, 2023</p>
        </div>
      </section>

      <main className="terms-body">
        <aside className="toc">
          <div className="toc-title">Table of Contents</div>
          <ul>
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="toc-cta">
            <p>Need Help?</p>
            <p>Contact our support team for clarifications.</p>
            <button className="link-btn">Contact Support →</button>
          </div>
        </aside>

        <section className="terms-content">
          {sections.map((section, index) => (
            <article key={section.id} id={section.id} className="terms-section">
              <div className="section-meta">
                <span className="section-number">{String(index + 1).padStart(2, '0')}</span>
                <h2>{section.title}</h2>
              </div>
              {section.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Terms;
