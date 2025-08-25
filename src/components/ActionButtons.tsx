import { BsEnvelope, BsMicrosoftTeams } from "react-icons/bs";
import { RecordData } from "../lib/types";

interface ActionButtonsProps {
  selectedAgents: RecordData[];
}

const ActionButtons = ({ selectedAgents }: ActionButtonsProps) => {
  return (
    <div className="flex gap-x-2">
      <a
        href={
          selectedAgents.length > 0
            ? `mailto:${selectedAgents
              .map((agent) => agent.AgentEmail)
              .join(";")}`
            : "#"
        }
        onClick={(e) => selectedAgents.length === 0 && e.preventDefault()}
      >
        <button
          disabled={selectedAgents.length === 0}
          className={`flex items-center gap-x-2 py-3 px-4 rounded-md text-white font-medium transition-colors ${selectedAgents.length === 0
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          <BsEnvelope />
          Open Outlook (To)
        </button>
      </a>
      <a
        href={
          selectedAgents.length > 0
            ? `mailto:?bcc=${selectedAgents
              .map((agent) => agent.AgentEmail)
              .join(";")}`
            : "#"
        }
        onClick={(e) => selectedAgents.length === 0 && e.preventDefault()}
      >
        <button
          disabled={selectedAgents.length === 0}
          className={`flex items-center gap-x-2 py-3 px-4 rounded-md text-white font-medium transition-colors ${selectedAgents.length === 0
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          <BsEnvelope />
          Open Outlook (Bcc)
        </button>
      </a>
      <a href="MSTeams:/l/chat/0" target="_blank">
        <button
          className={`flex items-center gap-x-2 py-3 px-4 rounded-md text-white font-medium transition-colors bg-blue-800 hover:bg-blue-900 cursor-pointer`}
        >
          <BsMicrosoftTeams />
          Open Teams
        </button>
      </a>
    </div>
  );
};

export default ActionButtons;