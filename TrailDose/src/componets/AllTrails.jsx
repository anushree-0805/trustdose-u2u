import React, { useEffect, useState } from "react";
import * as fcl from "@onflow/fcl";
import { Link } from "react-router-dom";

export default function AllTrails() {
  const [trials, setTrials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrials();
  }, []);

  const fetchTrials = async () => {
    try {
      const res = await fetch("/cadance/scripts/getAllTrials.cdc");
      const cadence = await res.text();

      const response = await fcl.query({
        cadence,
        args: () => [],
      });

      console.log("Fetched Trials:", response);
      setTrials(response);
    } catch (error) {
      console.error("Failed to fetch trials:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">🔬 Active Clinical Trials</h2>
        <p className="text-gray-600">Transparent, immutable trial registry on Flow blockchain</p>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading trials from blockchain...</p>
        </div>
      ) : trials.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No trials found. Be the first to register a trial!</p>
          <Link 
            to="/register-trial" 
            className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Register First Trial
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trials.slice(0, 6).map((trial, idx) => (
            <div key={idx} className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Phase {trial.phase}
                  </span>
                  <span className="text-xs text-gray-500">#{trial.id}</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {trial.title}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3">
                  <strong>Condition:</strong> {trial.condition}
                </p>
                
                <p className="text-sm text-gray-600 mb-3">
                  <strong>Institution:</strong> {trial.institution}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span>{trial.startDate}</span>
                  <span>to</span>
                  <span>{trial.endDate}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {trial.studyType}
                  </span>
                  <Link 
                    to={`/trial/${trial.id}`}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {trials.length > 6 && (
        <div className="text-center mt-8">
          <Link 
            to="/dashboard/pi" 
            className="inline-block bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition"
          >
            View All {trials.length} Trials
          </Link>
        </div>
      )}
    </div>
  );
}