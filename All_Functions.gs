function myCustomOnEdit(e) {
  // console.time("total time")
  processPayment(e);
  // console.timeEnd("total time")
}

function processPayment(e) {
  var sheet = e.source.getActiveSheet();
  var range = e.range;
  var column = range.getColumn();
  var row = range.getRow();

  if (column !== COL_DROPDOWN) return;

  let customerName = sheet.getRange(row, COL_CUSTOMER_NAME).getValue();
  let stbNo        = sheet.getRange(row, COL_STB_NO).getValue();
  let amount       = sheet.getRange(row, COL_AMOUNT).getValue();
  let amountBgColor = sheet.getRange(row, COL_AMOUNT).getBackground();
  let area         = sheet.getName();

  var selectedOption = range.getValue();
  var timestampCell  = sheet.getRange(row, MONTH_TIME_STAMP);
  var currentBgColor = sheet.getRange(row, COL_CUSTOMER_NAME).getBackground();

let dateTime = new Date().toLocaleString('en-US', {
  month: 'short', 
  day: '2-digit', 
  year: 'numeric', 
  hour: '2-digit', 
  minute: '2-digit', 
  hour12: true
}).replace(
  /(\w{3}) (\d{2}), (\d{4}), (\d{2}:\d{2}) ([AP]M)/, 
  '$2-$1-$3, $4$5'
);

  if (selectedOption === "PAID" && currentBgColor !== COLOR_PAID) {
    generateReceipt(customerName, stbNo, amount, dateTime, area);
    mainLogger(selectedOption, customerName, stbNo, dateTime, amount, amountBgColor, area);
    timestampCell.setValue(dateTime);
    sheet.getRange(row, COL_CUSTOMER_NAME).setBackground(COLOR_PAID);

    //     // 🟦 Debug start: create doc
    // console.time("1️⃣ createDocFile");
    // generateReceipt(customerName, stbNo, amount, dateTime, area);  
    // console.timeEnd("1️⃣ createDocFile");

    // // 🟩 Debug: logger
    // console.time("2️⃣ mainLogger");
    // mainLogger(selectedOption, customerName, stbNo, dateTime, amount, amountBgColor, area);
    // console.timeEnd("2️⃣ mainLogger");

    // // 🟨 Debug: timestamp writing
    // console.time("3️⃣ set timestamp");
    // timestampCell.setValue(dateTime);
    // console.timeEnd("3️⃣ set timestamp");

    // // 🟧 Debug: background color change
    // console.time("4️⃣ set background");
    // sheet.getRange(row, COL_CUSTOMER_NAME).setBackground(COLOR_PAID);
    // console.timeEnd("4️⃣ set background");

  } else if (selectedOption === "NOT_PAID" && currentBgColor === COLOR_PAID) {
    mainLogger(selectedOption, customerName, stbNo, dateTime, amount, amountBgColor, area);
    timestampCell.setValue("");
    sheet.getRange(row, COL_CUSTOMER_NAME).setBackground(null);
    // deleteDocFile(customerName, area);
    }
}

function generateReceipt(customerName, stbNo, amount, dateTime, area) {
  const safeCustomerName = String(customerName || "").replace(/[\\\/:*?"<>|#%{}~]/g, "_").trim();
  const safeArea = String(area || "").replace(/[\\\/:*?"<>|#%{}~]/g, "_").trim();

  const htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <style>
      @page { size: 80mm auto; margin: 4mm; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { font-family: Arial, sans-serif; font-size: 12px; width: 80mm; color: #000; background: #fff; }
    </style>
  </head>
  <body>
    <div style="width: 100%; padding: 4px;">
      <span style="font-size: 15px; letter-spacing: 0px; color: #000; display: block; white-space: nowrap; overflow: hidden; margin: 0">************************************************</span>
      <div style="margin: 0;">
        <div style="font-size: 20px; font-weight: bold; text-align: center;">ALVIN CABLE NETWORK</div>
        <div style="font-size: 15px; text-align: center;">KARASANGAL</div>
        <div style="font-size: 15px; text-align: center;">Contact: 9381855955 / 9444748410</div>
      </div>
      <span style="font-size: 15px; letter-spacing: 0px; color: #000; display: block; white-space: nowrap; overflow: hidden; margin: 0">************************************************</span>

      <div style="margin: 0; text-align: center;">
        <div style="font-size: 20px; font-weight: bold; line-height: 0.9; text-align: center;">TIC FIBER WI-FI</div>
        <div style="font-size: 15px; text-align: left; padding-left: 10px;">Installation + Router + 25 OTT = Free</div>
        <div style="font-size: 15px; text-align: left; font-weight: normal;">Pay ₹2000 &amp; Get 3 Months 50 MBPS UL</div>
      </div>
      <span style="font-size: 15px; letter-spacing: 0px; color: #000; display: block; white-space: nowrap; overflow: hidden; margin: 0">************************************************</span>

      <div style="margin: 0;">
        <div style="font-size: 15px; line-height: 1; padding: 1px 0;">20MBPS&nbsp;&nbsp;- Unlimited + 25 OTT - ₹265/-</div>
        <div style="font-size: 15px; line-height: 1; padding: 1px 0;">30MBPS&nbsp;&nbsp;- Unlimited + 25 OTT - ₹385/-</div>
        <div style="font-size: 15px; line-height: 1; padding: 1px 0;">50MBPS&nbsp;&nbsp;- Unlimited + 25 OTT - ₹500/-</div>
        <div style="font-size: 15px; line-height: 1; padding: 1px 0;">75MBPS&nbsp;&nbsp;- Unlimited + 25 OTT - ₹615/-</div>
        <div style="font-size: 15px; line-height: 1; padding: 1px 0;">150MBPS - Unlimited + 25 OTT - ₹815/-</div>
      </div>

      <span style="font-size: 15px; letter-spacing: 0px; line-height: 0.8; color: #000; display: block; white-space: nowrap; overflow: hidden; margin: 0;">************************************************</span>
      <div style="font-size: 18px; font-weight: normal; line-height: 0.9; text-align: center;">TCCL CABLE BILL</div>
      <span style="font-size: 15px; letter-spacing: 0px; color: #000; display: block; white-space: nowrap; overflow: hidden; margin: 0;">************************************************</span>

      <div style="margin: 0; font-size: 16px; line-height: 1.2;">
        <table style="width: 100%; border-collapse: collapse; table-layout: fixed;">
          <tr><td style="width: 110px; padding: 2px 0; vertical-align: top;">Name</td><td style="width: 15px; padding: 2px 0; vertical-align: top;">:</td><td style="padding: 2px 0; vertical-align: top;">${customerName || ""}</td></tr>
          <tr><td style="width: 110px; padding: 2px 0; vertical-align: top;">Area</td><td style="width: 15px; padding: 2px 0; vertical-align: top;">:</td><td style="padding: 2px 0; vertical-align: top;">${area || ""}</td></tr>
          <tr><td style="width: 110px; padding: 2px 0; vertical-align: top;">STB No</td><td style="width: 15px; padding: 2px 0; vertical-align: top;">:</td><td style="padding: 2px 0; vertical-align: top;">${stbNo || ""}</td></tr>
          <tr><td style="width: 110px; padding: 2px 0; vertical-align: top;">Amt Paid</td><td style="width: 15px; padding: 2px 0; vertical-align: top;">:</td><td style="padding: 2px 0; vertical-align: top;">₹${amount || ""}</td></tr>
          <tr><td style="width: 110px; padding: 2px 0; vertical-align: top;">Date &amp; Time</td><td style="width: 15px; padding: 2px 0; vertical-align: top;">:</td><td style="padding: 2px 0; vertical-align: top;">${dateTime || ""}</td></tr>
        </table>
      </div>

      <span style="font-size: 15px; letter-spacing: 0px; line-height: 0.8; color: #000; display: block; white-space: nowrap; overflow: hidden; margin: 0;">************************************************</span>
      <div style="text-align: center; font-weight: normal; line-height: 0.9; font-size: 15px; margin: 0;">THANK YOU FOR THE PAYMENT</div>
      <span style="font-size: 15px; letter-spacing: 0px; color: #000; display: block; white-space: nowrap; overflow: hidden; margin: 0;">************************************************</span>

      <div style="height: 16px;"></div>
      <div style="font-size: 10px; color: #000; line-height: 1;">•</div>
    </div>
  </body>
  </html>`;

  const blob = Utilities.newBlob(htmlContent, "text/html", "Receipt.html");
  const pdfBlob = blob.getAs("application/pdf").setName(`${safeCustomerName}_${safeArea}.pdf`);

  Logger.log("Info: " + safeCustomerName + "_" + safeArea);

  const receiptFolder = DriveApp.getFolderById(RECIPT_FOLDER_ID);
  const file = receiptFolder.createFile(pdfBlob);

  return file.getUrl();
}

// function createDocFile(customerName, stbNo, amount, dateTime, area) {
//   const tempFile = TEMPLATE_FILE.makeCopy(RECEIPT_FOLDER);
//   const tempDocFile = DocumentApp.openById(tempFile.getId());

//   const body = tempDocFile.getBody();
//   body.replaceText("{customerName}", customerName);
//   body.replaceText("{stbNo}", stbNo);
//   body.replaceText("{amount}", amount);
//   body.replaceText("{dateTime}", dateTime);
//   body.replaceText("{area}", area);

//   tempFile.setName(customerName + "_" + area);
//   tempDocFile.saveAndClose(); 
// }

function deleteDocFile(customerName, area) {
  const fileName = String(customerName) + "_" + String(area);

  // use same folder you used for create
  const files = RECEIPT_FOLDER.getFilesByName(fileName);

  let deleted = 0;
  while (files.hasNext()) {
    const file = files.next();
    file.setTrashed(true);
    deleted++;
  }

  Logger.log("🗑️ Deleted " + deleted + " file(s): " + fileName);
}

function mainLogger(selectedOption, customerName, stbNumber, dateTime, amount, amountBgColor, area) {
  const sheet = SpreadsheetApp.openById(ADMIN_ONLY_SS).getSheetByName(LOGGER_SHEET_NAME),
        lastRow = sheet.getLastRow() + 1;
  
  // Insert a checkbox in the first column
  sheet.getRange(lastRow, 1).insertCheckboxes();
  
  // Set the rest of the row values starting from column 2
  sheet.getRange(lastRow, 2, 1, 6).setValues([
    [customerName, selectedOption, stbNumber, dateTime, amount, area]
  ]);
  
  // Update the background of the "selectedOption" cell,
  // which is now in the third column (instead of column 2)
  if (selectedOption === "PAID") {
    sheet.getRange(lastRow, 3).setBackground(COLOR_PAID);
  } else if (selectedOption === "NOT_PAID") {
    sheet.getRange(lastRow, 3).setBackground(COLOR_NOT_PAID);
  }
  
  // Set the background color of the amount cell (column 6) to match original
  sheet.getRange(lastRow, 6).setBackground(amountBgColor);
}

function monthlyEntryAllFolderFaster() {
  const folder = DriveApp.getFolderById(ALL_COLLECTION_FOLDER);
  const files = folder.getFilesByType(MimeType.GOOGLE_SHEETS);

  while (files.hasNext()) {
    const file = files.next();
    const spreadsheet = SpreadsheetApp.open(file);
    const sheets = spreadsheet.getSheets();

    sheets.forEach(sheet => {
      const lastRow = sheet.getLastRow();
      if (lastRow < DATA_START_ROW) return; // No data rows

      // Grab all backgrounds in column A (starting from DATA_START_ROW)
      const range = sheet.getRange(DATA_START_ROW, COL_CUSTOMER_NAME, lastRow, 1); // A1 : A
      const backgrounds = range.getBackgrounds(); // 2D array

      // Loop in memory (faster than calling setBackground row-by-row)
      for (let i = 0; i < backgrounds.length; i++) {
        const currentColor = backgrounds[i][0].toUpperCase();

        if (currentColor === "#90EE90") {
          // Green → White
          backgrounds[i][0] = "#FFFFFF";
        } else if (currentColor === "#FFFFFF") {
          // White → Yellow
          backgrounds[i][0] = "#FFFF00";
        }
      }
      range.setBackgrounds(backgrounds);
    });

    Logger.log("Colors updated for: " + spreadsheet.getName());
  }

  Logger.log("Colors updated for ALL spreadsheets in the folder!");
}

function resetDropDownAllFiles() {
    var folderId = ALL_COLLECTION_FOLDER; // Folder ID where spreadsheets are stored
    var folder = DriveApp.getFolderById(folderId);
    var files = folder.getFilesByType(MimeType.GOOGLE_SHEETS);
    
    while (files.hasNext()) {
        var file = files.next();
        var spreadsheet = SpreadsheetApp.openById(file.getId());
        var sheets = spreadsheet.getSheets(); // Get all sheets in the spreadsheet
        
        sheets.forEach(function(sheet) {
            var lastRow = sheet.getLastRow(); // Get last row with data
            if (lastRow >= DATA_START_ROW) { // Ensure we don't reset an empty sheet
                sheet.getRange(DATA_START_ROW, COL_DROPDOWN, lastRow, 1).setValue(""); // Clear dropdown column from row 1 onwards
            }
        });

        Logger.log("Reset Column 4 for all sheets in: " + file.getName());
    }

    Logger.log("All spreadsheets in the folder have been updated!");
}

function copyAllGreenEntriesToFinal() {
  const folder = DriveApp.getFolderById(ALL_COLLECTION_FOLDER);
  const files = folder.getFiles();

  // 2) Open the "master" destination spreadsheet & sheet
  const destSpreadsheet = SpreadsheetApp.openById(ADMIN_ONLY_SS);
  const finalSheet = destSpreadsheet.getSheetByName("FINAL_ENTRY");

  if (!finalSheet) {
    SpreadsheetApp.getUi().alert("'FINAL_ENTRY' sheet not found in destination spreadsheet!");
    return;
  }

  // 3) Clear existing rows on the FINAL_ENTRY sheet (content only)
  const lastFinalRow = finalSheet.getLastRow();
  if (lastFinalRow >= DATA_START_ROW) {
    finalSheet
      .getRange(DATA_START_ROW, 1, lastFinalRow - DATA_START_ROW + 1, finalSheet.getLastColumn())
      .clearContent();
  }

  let totalEntries = 0;

  // Target color as hex (for Column A background)
  const targetHex = "#90EE90"; // light green

  // We copy columns A..E (5 cols), then append AREA as 6th column
  const columnsToCopy = [0, 1, 2, 3, 4];

  // We'll collect all rows here and write once at the end (FAST)
  const allOutputRows = [];

  // 4) Loop through all files in the folder
  while (files.hasNext()) {
    const file = files.next();

    // Only process Google Sheets
    if (file.getMimeType() === MimeType.GOOGLE_SHEETS) {
      const sourceSpreadsheet = SpreadsheetApp.open(file);
      const allSheets = sourceSpreadsheet.getSheets();

      // 5) For each sheet, check the rows
      allSheets.forEach(function (sheet) {
        const lastRow = sheet.getLastRow();
        if (lastRow < DATA_START_ROW) return; // no data

        const area = sheet.getName(); // 🔹 AREA from sheet name

        // We only need A..E (5 columns) now
        const numCols = 5; 
        const numRows = lastRow - DATA_START_ROW + 1;

        const dataRange = sheet.getRange(DATA_START_ROW, 1, numRows, numCols); // A..E
        const data = dataRange.getValues();
        const backgrounds = dataRange.getBackgrounds(); // hex colors

        // 6) Iterate each row in the data
        for (let rowIndex = 0; rowIndex < numRows; rowIndex++) {
          const bgA = backgrounds[rowIndex][0]; // Column A background (hex)

          // Match exact color (case-insensitive)
          if (bgA && bgA.toUpperCase() === targetHex.toUpperCase()) {
            // Build base data from A..E
            const rowDataToCopy = columnsToCopy.map(index => data[rowIndex][index]);
            // Append AREA (sheet name)
            rowDataToCopy.push(area);

            allOutputRows.push(rowDataToCopy);
            totalEntries++;
          }
        }
      });
    }
  }

  // 7) Write everything to FINAL_ENTRY in ONE shot (super fast)
  if (allOutputRows.length > 0) {
    finalSheet
      .getRange(DATA_START_ROW, 1, allOutputRows.length, allOutputRows[0].length)
      .setValues(allOutputRows);
  }

  Logger.log("Copied " + totalEntries + " green rows into FINAL_ENTRY with area.");
  // SpreadsheetApp.getUi().alert("Copied " + totalEntries + " green rows into FINAL_ENTRY.");
}

function resetAll() {
    resetDropDownAllFiles(); // Call existing function

    const folder = DriveApp.getFolderById(ALL_COLLECTION_FOLDER);
    const files = folder.getFiles();

    while (files.hasNext()) {
        const file = files.next();
        if (file.getMimeType() === MimeType.GOOGLE_SHEETS) {
            const spreadsheet = SpreadsheetApp.open(file);
            const sheets = spreadsheet.getSheets();

            sheets.forEach(sheet => {
                const lastRow = sheet.getLastRow();
                const lastColumn = sheet.getLastColumn(); // Get the last column with data
                
                if (lastRow >= DATA_START_ROW) {
                    sheet.getRange(DATA_START_ROW, COL_CUSTOMER_NAME, lastRow, 1).setBackground(null); // Reset color for Name column (Column A)
                    
                    if (lastColumn >= 4) {
                        sheet.getRange(DATA_START_ROW, MONTH_TIME_STAMP, lastRow, lastColumn).clearContent();
                    }
                }
            });
        }
    }

    // Reset LOGGER sheet in ADMIN_ONLY_SS
    const adminSheet = SpreadsheetApp.openById(ADMIN_ONLY_SS).getSheetByName(LOGGER_SHEET_NAME);
    if (adminSheet) {
        const lastRow = adminSheet.getLastRow();
        const lastColumn = adminSheet.getLastColumn();

        if (lastRow >= DATA_START_ROW) {
            const range = adminSheet.getRange(DATA_START_ROW, 1, lastRow, lastColumn);
            range.clearContent().clearDataValidations().setBackground(null);
        }
    }


    // Delete all files in RECIPT_FOLDER_ID
    const receiptFolder = DriveApp.getFolderById(RECIPT_FOLDER_ID);
    const receiptFiles = receiptFolder.getFiles();

    while (receiptFiles.hasNext()) {
        const file = receiptFiles.next();
        file.setTrashed(true); // Move to trash instead of permanently deleting
        Logger.log("Deleted Receipt File: " + file.getName());
    }

    Logger.log("Reset process completed successfully!");
}

function settings(e) {
    var range = e.range;
    var column = range.getColumn();
    var row = range.getRow();

    if (column === 5 && (row === 6 || row === 8 || row === 11) && range.getValue() === true) {

        range.setBackground("#FF0000"); 
        SpreadsheetApp.flush(); //  Forces immediate UI update

        if (row === 6) {
            copyAllGreenEntriesToFinal();
        } else if (row === 8) {
            // monthlyEntryAllFolderFaster();
            // resetDropDownAllFiles();
        } else if (row === 11) {
            // resetAll();
        }

        range.setBackground(null); 
        range.setValue(false); 
    }
}
