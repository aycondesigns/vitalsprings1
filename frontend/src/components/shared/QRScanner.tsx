import React, { useState } from 'react';

const QRScanner: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  
  const startScan = () => {
    setScanning(true);
    // In a real implementation, this would initialize the camera and QR scanner
    // For demo purposes, we'll simulate a successful scan after 2 seconds
    setTimeout(() => {
      setScanning(false);
      setResult("VS-2023-001245 - Adunni Adeboye");
    }, 2000);
  };
  
  const resetScan = () => {
    setResult(null);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">QR Health Card Scanner</h3>
      
      {!result ? (
        <div className="text-center">
          <div className="border-2 border-dashed border-gray-300 rounded-lg w-64 h-64 mx-auto flex items-center justify-center mb-4">
            {scanning ? (
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Scanning for QR code...</p>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                </div>
                <p className="text-gray-600">Position QR code in frame</p>
              </div>
            )}
          </div>
          
          <button
            onClick={startScan}
            disabled={scanning}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium disabled:opacity-50"
          >
            {scanning ? "Scanning..." : "Start Scan"}
          </button>
        </div>
      ) : (
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h4 className="text-lg font-bold text-gray-900 mb-2">Scan Successful</h4>
          <p className="text-gray-700 mb-4">{result}</p>
          <div className="flex justify-center space-x-3">
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
              View Patient Record
            </button>
            <button 
              onClick={resetScan}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg"
            >
              Scan Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QRScanner;