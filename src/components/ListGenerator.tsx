"use client"
import { useEffect, useState, useMemo } from "react";
import { BsPeopleFill } from "react-icons/bs";
import FilterSection from "./FilterSection";
import ContactsTable from "./ContactsTable";
import MailingListOutput from "./MailingListOutput";
import ActionButtons from "./ActionButtons";
import { RecordData } from "../lib/types";

const ListGenerator = () => {
  const [data, setData] = useState<RecordData[]>([]);
  const [departmentFilters, setDepartmentFilters] = useState<string[]>([]);
  const [divisionFilters, setDivisionFilters] = useState<string[]>([]);
  const [stateFilters, setStateFilters] = useState<string[]>([]);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [selectedAgents, setSelectedAgents] = useState<RecordData[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Pagination
  const [page, setPage] = useState(1);
  const pageSize = 100;

  // Fetch data only once initially or when pagination changes
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/emp-data?page=${page}&limit=${pageSize}`);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        
        if (Array.isArray(result.data)) {
          // For first page, replace data. For subsequent pages, append
          if (page === 1) {
            setData(result.data);
          } else {
            setData(prevData => [...prevData, ...result.data]);
          }
        } else {
          setError("Data format error: Expected an array");
          setData([]);
        }
      } catch (error) {
        setError(error instanceof Error ? error.message : "Unknown error");
        setData([]);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [page]);

  // Derived state using useMemo instead of useEffect + useState
  const departments = useMemo(() => {
    if (!Array.isArray(data) || data.length === 0) return [];
    return [...new Set(data.map(record => record.Department))].filter(Boolean);
  }, [data]);
  
  const divisions = useMemo(() => {
    if (!Array.isArray(data) || data.length === 0) return [];
    return [...new Set(data.map(record => record.Division))].filter(Boolean);
  }, [data]);
  
  const states = useMemo(() => {
    if (!Array.isArray(data) || data.length === 0) return [];
    return [...new Set(data.map(record => record.AgentState))].filter(Boolean);
  }, [data]);

  // Use useMemo for filtered results instead of useEffect + state update
  const filteredOutputs = useMemo(() => {
    if (!Array.isArray(data)) return [];
    
    let filtered = [...data];
    
    // Filter by department
    if (departmentFilters.length > 0) {
      filtered = filtered.filter((res) => 
        departmentFilters.includes(res.Department)
      );
    }
    
    // Filter by division
    if (divisionFilters.length > 0) {
      filtered = filtered.filter((res) => 
        res.Division && divisionFilters.includes(res.Division)
      );
    }
    
    // Filter by state
    if (stateFilters.length > 0) {
      filtered = filtered.filter((res) => 
        res.AgentState && stateFilters.includes(res.AgentState)
      );
    }
    
    // Filter by search term
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (res) =>
          res.Emp_Full_Name.toLowerCase().includes(term) ||
          res.AgentEmail.toLowerCase().includes(term)
      );
    }
    
    return filtered;
  }, [data, departmentFilters, divisionFilters, stateFilters, searchTerm]);

  // Filter toggle handlers
  const toggleDepartmentFilter = (department: string) => {
    setDepartmentFilters(prev => 
      prev.includes(department) 
        ? prev.filter(item => item !== department) 
        : [...prev, department]
    );
  };

  const toggleDivisionFilter = (division: string) => {
    setDivisionFilters(prev => 
      prev.includes(division) 
        ? prev.filter(item => item !== division) 
        : [...prev, division]
    );
  };

  const toggleStateFilter = (state: string) => {
    setStateFilters(prev => 
      prev.includes(state) 
        ? prev.filter(item => item !== state) 
        : [...prev, state]
    );
  };

  const toggleActiveFilter = (status: string) => {
    setActiveFilters(prev => 
      prev.includes(status) 
        ? prev.filter(item => item !== status) 
        : [...prev, status]
    );
  };

  // Agent selection handlers
  const toggleSelectedAgents = (selection: RecordData) => {
    setSelectedAgents(prev => {
      if (prev.some((agent) => agent.Emp_Full_Name === selection.Emp_Full_Name)) {
        return prev.filter(
          (selected) => selected.Emp_Full_Name !== selection.Emp_Full_Name
        );
      } else {
        return [...prev, selection];
      }
    });
  };

  const selectAllVisible = () => {
    setSelectedAgents(prev => {
      const combined = [...prev];
      
      filteredOutputs.forEach((item) => {
        if (!combined.some((agent) => agent.Emp_Full_Name === item.Emp_Full_Name)) {
          combined.push(item);
        }
      });
      
      return combined;
    });
  };

  const deselectAllVisible = () => {
    setSelectedAgents(prev => 
      prev.filter(
        (selected) => !filteredOutputs.some(
          (item) => item.Emp_Full_Name === selected.Emp_Full_Name
        )
      )
    );
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  // Load more data when scrolling to bottom
  const loadMore = () => {
    setPage(prevPage => prevPage + 1);
  };

  return (
    <div className="max-w-screen-lg mx-auto p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <BsPeopleFill className="mr-2 text-blue-600" />
        Mailing List Generator
      </h3>
      <div className="w-full max-w-4xl flex flex-col gap-y-2 bg-white rounded-lg shadow-md p-6">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        <FilterSection
          departments={departments}
          departmentFilters={departmentFilters}
          toggleDepartmentFilter={toggleDepartmentFilter}
          divisions={divisions}
          divisionFilters={divisionFilters}
          toggleDivisionFilter={toggleDivisionFilter}
          states={states}
          stateFilters={stateFilters}
          toggleStateFilter={toggleStateFilter}
          toggleActiveFilter={toggleActiveFilter}
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange}
        />

        <ContactsTable
          filteredOutputs={filteredOutputs}
          selectedAgents={selectedAgents}
          toggleSelectedAgents={toggleSelectedAgents}
          selectAllVisible={selectAllVisible}
          deselectAllVisible={deselectAllVisible}
          isLoading={isLoading}
          loadMore={loadMore}
        />

        <MailingListOutput selectedAgents={selectedAgents} />

        <ActionButtons selectedAgents={selectedAgents} />
      </div>
    </div>
  );
};

export default ListGenerator;