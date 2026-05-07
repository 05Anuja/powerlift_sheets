import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";

const countries = [
  { name: "India", code: "IN" },
  { name: "Australia", code: "AUD" },
  { name: "Austria", code: "EUR" },
  { name: "Belgium", code: "EUR" },
  { name: "Bulgaria", code: "BGN" },
  { name: "Canada", code: "CAD" },
  { name: "China", code: "CNY" },
  { name: "Croatia", code: "EUR" },
  { name: "Cyprus", code: "EUR" },
];

const CountryDropdown = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("IN");

  const dropdownRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={dropdownRef} className="relative z-50">

      {/* Trigger */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1"
      >
        {selected}

        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute left-0 md:left-auto md:right-0 mt-3 w-64
            bg-black text-white rounded-xl shadow-lg p-3
            border border-gray-800
            transform transition-all duration-200 ease-out
            opacity-100 scale-100 translate-y-0
          "
        >

          {/* Search */}
          <div className="flex items-center gap-2 border border-gray-600 rounded-lg px-2 py-1 mb-3">
            <Search size={16} />

            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Country List */}
          <div className="max-h-60 overflow-y-auto no-scrollbar">

            {filtered.map((c, index) => (
              <div
                key={index}
                onClick={() => {
                  setSelected(c.code);
                  setOpen(false);
                }}
                className="flex justify-between px-3 py-2 rounded-lg hover:bg-gray-800 cursor-pointer"
              >
                <span>{c.name}</span>

                <span className="text-gray-400">
                  {c.code}
                </span>
              </div>
            ))}

          </div>
        </div>
      )}
    </div>
  );
};

export default CountryDropdown;