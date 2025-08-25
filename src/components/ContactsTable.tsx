import { BsPeopleFill, BsExclamationCircle } from "react-icons/bs";
import { RecordData } from "../lib/types";
import { useRef, useCallback } from "react";
import { FixedSizeList as List } from "react-window";
import AutoSizer from "react-virtualized-auto-sizer";

interface ContactsTableProps {
  filteredOutputs: RecordData[];
  selectedAgents: RecordData[];
  toggleSelectedAgents: (agent: RecordData) => void;
  selectAllVisible: () => void;
  deselectAllVisible: () => void;
  isLoading: boolean;
  loadMore: () => void;
}

const ContactsTable = ({
  filteredOutputs,
  selectedAgents,
  toggleSelectedAgents,
  selectAllVisible,
  deselectAllVisible,
  isLoading,
  loadMore,
}: ContactsTableProps) => {
  const observer = useRef<IntersectionObserver | null>(null);
  
  // TO DO: Resolve infinite scrolling when list contains no further items
  // Reference for infinite scrolling
  const lastRowRef = useCallback((node: HTMLElement | null) => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        loadMore();
      }
    });
    
    if (node) observer.current.observe(node);
  }, [isLoading, loadMore]);

  // Row renderer for virtualized list
  const Row = useCallback(({ index, style }: { index: number; style: React.CSSProperties }) => {
    const res = filteredOutputs[index];
    const isLastElement = index === filteredOutputs.length - 1;
    
    return (
      <div 
        ref={isLastElement ? lastRowRef : null}
        style={style} 
        className={`flex border-b border-gray-200 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-50 transition-colors`}
      >
        <div className="py-2 px-3 w-12 text-left truncate">
          <input
            type="checkbox"
            checked={selectedAgents.some(
              (agent) => agent.Emp_Full_Name === res.Emp_Full_Name
            )}
            onChange={() => toggleSelectedAgents(res)}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
          />
        </div>
        <div className="py-2 px-3 w-1/6 text-gray-800 truncate" title={res.Emp_Full_Name}>
          {res.Emp_Full_Name}
        </div>
        <div className="py-2 px-3 w-1/4 text-gray-600 truncate" title={res.AgentEmail}>
          {res.AgentEmail}
        </div>
        <div className="py-2 px-3 w-1/6 text-gray-600 truncate" title={res.Department}>
          {res.Department}
        </div>
        <div className="py-2 px-3 w-1/6 text-gray-600 truncate" title={res.Division}>
          {res.Division}
        </div>
        <div className="py-2 px-3 w-1/6 text-gray-600 truncate" title={res.AgentState}>
          {res.AgentState}
        </div>
      </div>
    );
  }, [filteredOutputs, selectedAgents, toggleSelectedAgents, lastRowRef]);

  // Table header component
  const TableHeader = () => (
    <div className="sticky top-0 bg-gray-100 flex border-b border-gray-200">
      <div className="py-2 px-3 w-12 text-left">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          Select
        </span>
      </div>
      <div className="py-2 px-3 w-1/6 text-left">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          Name
        </span>
      </div>
      <div className="py-2 px-3 w-1/4 text-left">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          Email
        </span>
      </div>
      <div className="py-2 px-3 w-1/6 text-left">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          Department
        </span>
      </div>
      <div className="py-2 px-3 w-1/6 text-left">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          Division
        </span>
      </div>
      <div className="py-2 px-3 w-1/6 text-left">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          State
        </span>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <div className="flex justify-between items-center mb-3">
        <h5 className="font-bold text-gray-700 flex items-center">
          <BsPeopleFill className="mr-2 text-blue-600" />
          Contacts ({filteredOutputs.length})
        </h5>
        <div className="flex space-x-2">
          <button
            onClick={selectAllVisible}
            className="px-3 py-1 text-xs bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-colors"
          >
            Select All
          </button>
          <button
            onClick={deselectAllVisible}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Deselect All
          </button>
        </div>
      </div>

      {isLoading && filteredOutputs.length === 0 ? (
        <div className="flex justify-center items-center h-64 bg-white rounded-md border border-gray-200">
          <div className="animate-pulse text-gray-400">
            Loading contacts...
          </div>
        </div>
      ) : filteredOutputs.length === 0 ? (
        <div className="flex flex-col justify-center items-center h-64 bg-white rounded-md border border-gray-200">
          <BsExclamationCircle className="text-gray-400 text-3xl mb-2" />
          <p className="text-gray-500">No contacts match your filters</p>
        </div>
      ) : (
        <div className="border border-gray-200 rounded-md overflow-hidden">
          <TableHeader />
          <div className="h-64">
            <AutoSizer>
              {({ height, width }) => (
                <List
                  height={height}
                  width={width}
                  itemCount={filteredOutputs.length}
                  itemSize={35}
                >
                  {Row}
                </List>
              )}
            </AutoSizer>
          </div>
          {isLoading && filteredOutputs.length > 0 && (
            <div className="py-2 text-center text-gray-400">
              Loading more...
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ContactsTable;