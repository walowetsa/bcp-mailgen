import { useState } from "react";
import { BsEnvelope, BsCheck, BsCopy } from "react-icons/bs";
import { RecordData } from "../lib/types";

interface MailingListOutputProps {
  selectedAgents: RecordData[];
}

const MailingListOutput = ({ selectedAgents }: MailingListOutputProps) => {
  const [copied, setCopied] = useState(false);

  const copyContent = async () => {
    if (selectedAgents.length === 0) return;
    
    const emailList = selectedAgents.map(agent => agent.AgentEmail).join("; ");
    
    try {
      await navigator.clipboard.writeText(emailList);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
      // Fallback for browsers that don't support Clipboard API
      const textArea = document.createElement("textarea");
      textArea.value = emailList;
      textArea.style.position = "fixed";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Fallback copy failed: ", err);
      }
      
      document.body.removeChild(textArea);
    }
  };

  const emailListDisplay = selectedAgents.length > 0 
    ? selectedAgents.map((agent, index) => (
        <span key={agent.Emp_Full_Name + index}>
          {agent.AgentEmail}
          {index !== selectedAgents.length - 1 && "; "}
        </span>
      ))
    : <p className="text-gray-400 italic">Select contacts to generate email list</p>;

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h5 className="font-bold text-gray-700 mb-3 flex items-center">
        <BsEnvelope className="mr-2 text-blue-600" />
        Generate Mailing List
        <span className="ml-2 text-sm font-normal text-gray-500">
          {/* TO DO: Fix value update (will add to length when filters are applied) */}
          ({selectedAgents.length} contacts selected)
        </span>
      </h5>
      <div className="bg-white p-4 rounded-md border border-gray-200 relative min-h-20 max-h-64 overflow-y-auto">
        <div className="pr-8 break-words text-gray-700">
          {emailListDisplay}
        </div>
        <button
          onClick={copyContent}
          disabled={selectedAgents.length === 0}
          className={`absolute bottom-3 right-3 p-2 rounded-md transition-colors ${
            selectedAgents.length === 0
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : copied
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          title="Copy to clipboard"
        >
          {copied ? <BsCheck className="text-lg" /> : <BsCopy />}
        </button>
      </div>
    </div>
  );
};

export default MailingListOutput;