import React from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Loader } from "lucide-react";
import RecipeCard from "./RecipeCard";

const SearchView = ({ meals, loading }) => {
  return (
    <>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to={"/"}
          className="text-yellow-400 hover:text-yellow-300 flex items-center mb-6 font-medium transition text-lg group"
        >
          <ChevronLeft className="w-6 h-6 mr-1" />
          Back to Dashboard
        </Link>
        {loading && (
          <div className="text-center p-8 text-gray-400">
            <Loader className="animate-spin inline-block mr-2 text-blue-400" />
            Searching the Database...
          </div>
        )}
        {!loading && meals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
            {meals.map((meal, index)=> <RecipeCard key={index} meal={meal}/>)}
          </div>
          )}
      </main>
    </>
  );
};

export default SearchView;
