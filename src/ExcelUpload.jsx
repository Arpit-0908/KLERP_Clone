  import React, { useEffect } from "react";
  import * as XLSX from "xlsx";

  const ExcelUpload = ({ setData, filename }) => {
    useEffect(() => {
      if (!filename) {
        console.error("Filename is not provided!");
        return;
      }

      const fetchExcelFile = async () => {
        try {
          const response = await fetch(`/${filename}`); // Dynamically fetch file
          if (!response.ok) throw new Error(`Failed to fetch ${filename}`);

          const blob = await response.blob();
          const reader = new FileReader();

          reader.onload = (e) => {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: "array" });
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const parsedData = XLSX.utils.sheet_to_json(sheet);
            setData(parsedData);
          };

          reader.readAsArrayBuffer(blob);
        } catch (error) {
          console.error("Error loading Excel file:", error);
        }
      };

      fetchExcelFile();
    }, [setData, filename]);

    return null; // No UI needed
  };

  export default ExcelUpload;
