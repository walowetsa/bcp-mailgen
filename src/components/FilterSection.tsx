import { useState } from "react";
import { BsFilterCircle, BsCaretDownFill, BsCaretUpFill, BsCheck, BsSearch } from "react-icons/bs";

interface FilterSectionProps {
  departments: string[];
  departmentFilters: string[];
  toggleDepartmentFilter: (department: string) => void;
  
  divisions: string[];
  divisionFilters: string[];
  toggleDivisionFilter: (division: string) => void;
  
  states: string[];
  stateFilters: string[];
  toggleStateFilter: (state: string) => void;
  
  toggleActiveFilter: (status: string) => void;
  searchTerm: string;
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FilterSection = ({
  departments,
  departmentFilters,
  toggleDepartmentFilter,
  
  divisions,
  divisionFilters,
  toggleDivisionFilter,
  
  states,
  stateFilters,
  toggleStateFilter,
  
  toggleActiveFilter,
  searchTerm,
  handleSearchChange,
}: FilterSectionProps) => {
  const [showDepartmentDropdown, setShowDepartmentDropdown] = useState(false);
  const [showDivisionDropdown, setShowDivisionDropdown] = useState(false);
  const [showStateDropdown, setShowStateDropdown] = useState(false);
  const [showActiveDropdown, setShowActiveDropdown] = useState(false);

  // Function to close all dropdowns
  const closeAllDropdowns = () => {
    setShowDepartmentDropdown(false);
    setShowDivisionDropdown(false);
    setShowStateDropdown(false);
    setShowActiveDropdown(false);
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h5 className="font-bold text-gray-700 mb-3 flex items-center">
        <BsFilterCircle className="mr-2 text-blue-600" /> Filters
      </h5>
      <div className="flex flex-col gap-y-4">
        {/* Department Filter */}
        <div className="relative">
          <h5 className="text-sm font-medium text-gray-600 mb-1">
            Department
          </h5>
          <div
            onClick={() => {
              closeAllDropdowns();
              setShowDepartmentDropdown(!showDepartmentDropdown);
            }}
            className="bg-white p-3 rounded-md flex items-center border border-gray-300 hover:border-blue-500 hover:cursor-pointer transition-colors"
          >
            <span className="text-gray-800">
              {departmentFilters.length === 0
                ? "All Departments"
                : departmentFilters.length === 1
                  ? departmentFilters[0]
                  : `${departmentFilters.length} Departments Selected`}
            </span>
            <span className="ml-auto text-gray-500">
              {!showDepartmentDropdown ? (
                <BsCaretDownFill />
              ) : (
                <BsCaretUpFill />
              )}
            </span>
          </div>
          {showDepartmentDropdown && (
            <div className="absolute z-10 mt-1 w-full bg-white rounded-md shadow-lg max-h-60 overflow-y-auto border border-gray-200">
              <ul className="py-1">
                {departments.map((dep, index) => (
                  <li
                    key={index}
                    onClick={() => toggleDepartmentFilter(dep)}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <div
                      className={`${departmentFilters.includes(dep)
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-700"
                        } px-4 py-2 flex items-center hover:cursor-pointer`}
                    >
                      {dep}
                      <span className="ml-auto">
                        {departmentFilters.includes(dep) && (
                          <BsCheck className="text-blue-600 text-lg" />
                        )}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Division Filter */}
        <div className="relative">
          <h5 className="text-sm font-medium text-gray-600 mb-1">
            Division
          </h5>
          <div
            onClick={() => {
              closeAllDropdowns();
              setShowDivisionDropdown(!showDivisionDropdown);
            }}
            className="bg-white p-3 rounded-md flex items-center border border-gray-300 hover:border-blue-500 hover:cursor-pointer transition-colors"
          >
            <span className="text-gray-800">
              {divisionFilters.length === 0
                ? "All Divisions"
                : divisionFilters.length === 1
                  ? divisionFilters[0]
                  : `${divisionFilters.length} Divisions Selected`}
            </span>
            <span className="ml-auto text-gray-500">
              {!showDivisionDropdown ? (
                <BsCaretDownFill />
              ) : (
                <BsCaretUpFill />
              )}
            </span>
          </div>
          {showDivisionDropdown && (
            <div className="absolute z-10 mt-1 w-full bg-white rounded-md shadow-lg max-h-60 overflow-y-auto border border-gray-200">
              <ul className="py-1">
                {divisions.map((div, index) => (
                  <li
                    key={index}
                    onClick={() => toggleDivisionFilter(div)}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <div
                      className={`${divisionFilters.includes(div)
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-700"
                        } px-4 py-2 flex items-center hover:cursor-pointer`}
                    >
                      {div}
                      <span className="ml-auto">
                        {divisionFilters.includes(div) && (
                          <BsCheck className="text-blue-600 text-lg" />
                        )}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* State Filter */}
        <div className="relative">
          <h5 className="text-sm font-medium text-gray-600 mb-1">
            State
          </h5>
          <div
            onClick={() => {
              closeAllDropdowns();
              setShowStateDropdown(!showStateDropdown);
            }}
            className="bg-white p-3 rounded-md flex items-center border border-gray-300 hover:border-blue-500 hover:cursor-pointer transition-colors"
          >
            <span className="text-gray-800">
              {stateFilters.length === 0
                ? "All States"
                : stateFilters.length === 1
                  ? stateFilters[0]
                  : `${stateFilters.length} States Selected`}
            </span>
            <span className="ml-auto text-gray-500">
              {!showStateDropdown ? (
                <BsCaretDownFill />
              ) : (
                <BsCaretUpFill />
              )}
            </span>
          </div>
          {showStateDropdown && (
            <div className="absolute z-10 mt-1 w-full bg-white rounded-md shadow-lg max-h-60 overflow-y-auto border border-gray-200">
              <ul className="py-1">
                {states.map((state, index) => (
                  <li
                    key={index}
                    onClick={() => toggleStateFilter(state)}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <div
                      className={`${stateFilters.includes(state)
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-700"
                        } px-4 py-2 flex items-center hover:cursor-pointer`}
                    >
                      {state}
                      <span className="ml-auto">
                        {stateFilters.includes(state) && (
                          <BsCheck className="text-blue-600 text-lg" />
                        )}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Search */}
        <div>
          <h5 className="text-sm font-medium text-gray-600 mb-1">Search</h5>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <BsSearch />
            </span>
            <input
              type="text"
              placeholder="Search by name or email"
              value={searchTerm}
              onChange={handleSearchChange}
              className="bg-white pl-10 p-3 rounded-md w-full border border-gray-300 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;