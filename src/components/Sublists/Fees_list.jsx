import React from "react";

const paymentOptions = [
  { label: "My Payments", tab: "dash" },
  { label: "My SEM Fee Structure", tab: "sem-fee" },
  { label: "Verify Fee Payment Status online", tab: "verify-fee" },
  { label: "PAY - HOSTEL", tab: "pay-hostel" },
  { label: "PAY - EXAM SECTION - CERTIFICATES", tab: "pay-exam-cert" },
  { label: "PAY - END SEM EXAM FEE", tab: "pay-end-sem" },
  { label: "PAY - TUITION FEE", tab: "pay-tuition" },
  { label: "PAY - PLACEMENT", tab: "pay-placement" },
  { label: "PAY - SPORTS", tab: "pay-sports" },
  { label: "PAY - ERP/SAP FEE", tab: "pay-erp" },
  { label: "PAY - REMEDIAL CLASS FEE", tab: "pay-remedial" },
  { label: "PAY - OTHER FEES", tab: "pay-other" },
  { label: "PAY - EMPLOYABILITY CAREER PATH", tab: "pay-career-path" },
  { label: "PAY - CAREER DEVELOPMENT FEES", tab: "pay-career-dev" },
  { label: "PAY - DETAINED COURSE REGISTRATION FEE", tab: "pay-detained" },
  { label: "PAY - COURSERA FEE", tab: "pay-coursera" },
  { label: "PAY - DUES", tab: "pay-dues" },
  { label: "PAY - CHEQUE PAYMENTS", tab: "pay-cheque" },
  { label: "PAY - SKILL DEVELOPMENT FEES", tab: "pay-skill-dev" },
  { label: "PAY - TRAININGS FEE", tab: "pay-training" },
  { label: "PAY - RE REGISTRATION FEE", tab: "pay-re-reg" },
];

const FeesList = ({ setActiveTab }) => {
  return (
    <>
      {paymentOptions.map((item, index) => (
        <tr
          className="sublist"
          key={index}
          style={{ cursor: "pointer" }}
          onClick={() => setActiveTab(item.tab)} 
        >
          <td className="sublist-item" colSpan="2">
            <i className="fa-solid fa-angles-right"></i> {item.label}
          </td>
        </tr>
      ))}
    </>
  );
};

export default FeesList;
