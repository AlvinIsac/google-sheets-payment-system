# Google Sheets Payment System

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000)
![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=googleappsscript&logoColor=fff)
![Google Sheets](https://img.shields.io/badge/Google%20Sheets-34A853?style=for-the-badge&logo=googlesheets&logoColor=fff)
![Google Drive](https://img.shields.io/badge/Google%20Drive-4285F4?style=for-the-badge&logo=googledrive&logoColor=fff)

A simple Google Apps Script project for managing cable bill collections with Google Sheets and Google Drive.

When a customer is marked as paid, the script can create a PDF receipt, save it to Drive, update the customer row, and write the payment details to an admin log sheet.

## Features

- Track customer payment status from a Google Sheet dropdown
- Generate a PDF receipt when a customer is marked `PAID`
- Save receipts automatically in a Google Drive folder
- Log paid and not-paid actions in an admin spreadsheet
- Mark paid customers with a green background color
- Add a payment timestamp to the customer row
- Copy all paid entries into a `FINAL_ENTRY` sheet
- Reset dropdowns, colors, timestamps, logs, and old receipts for a new month
- Work with multiple Google Sheets files inside one Drive folder

## Sheet Format

Each collection sheet should use this column order:

| Column | Name | Used For |
| --- | --- | --- |
| A | Customer Name | Customer name and paid color |
| B | Amount | Bill amount |
| C | Payment Status | Dropdown value: `PAID` or `NOT_PAID` |
| D | STB No | Set-top box number |
| E | Timestamp | Payment date and time |

The sheet name is used as the customer area name in receipts and logs.

## Project Files

| File | Purpose |
| --- | --- |
| `config.gs` | Stores column numbers, Drive folder IDs, spreadsheet IDs, sheet names, and colors |
| `All_Functions.gs` | Contains receipt generation, payment logging, export, reset, and settings functions |

## Setup

1. Create or prepare your Google Sheets collection files.
2. Create an admin spreadsheet with these sheets:
   - `LOGGER`
   - `FINAL_ENTRY`
3. Create a Google Drive folder for receipt PDFs.
4. Open Apps Script and add the files from this project.
5. Update `config.gs` with your own IDs:
   - `ALL_COLLECTION_FOLDER`
   - `ADMIN_ONLY_SS`
   - `RECIPT_FOLDER_ID`
   - any other template or folder IDs you want to use
6. Add a dropdown in column C with these values:
   - `PAID`
   - `NOT_PAID`
7. Create an installable **On edit** trigger for:
   - `myCustomOnEdit`

## How It Works

### Mark a Customer as Paid

Change the payment status in column C to `PAID`.

The script will:

- Create a PDF receipt
- Save the receipt in the configured Drive folder
- Add a row to the `LOGGER` sheet
- Write the payment timestamp in column E
- Change the customer name cell to green

### Mark a Customer as Not Paid

Change the payment status in column C to `NOT_PAID`.

The script will:

- Add a `NOT_PAID` entry to the `LOGGER` sheet
- Clear the timestamp
- Remove the green paid color from the customer name cell

## Useful Functions

| Function | What It Does |
| --- | --- |
| `myCustomOnEdit(e)` | Main edit trigger function |
| `processPayment(e)` | Handles payment dropdown changes |
| `generateReceipt(...)` | Builds and saves the PDF receipt |
| `mainLogger(...)` | Writes payment activity to the admin logger |
| `copyAllGreenEntriesToFinal()` | Copies all paid rows into `FINAL_ENTRY` |
| `resetDropDownAllFiles()` | Clears payment dropdown values in all collection sheets |
| `monthlyEntryAllFolderFaster()` | Updates monthly customer background colors |
| `resetAll()` | Clears monthly data, logger rows, colors, and old receipt files |
| `settings(e)` | Runs selected admin actions from checkbox cells |

## Monthly Workflow

At the end of a billing month:

1. Run `copyAllGreenEntriesToFinal()` to collect all paid entries.
2. Review the `FINAL_ENTRY` sheet.
3. Run `resetAll()` when you are ready to start a new month.

`resetAll()` moves old receipt files to trash, clears logger data, clears dropdowns, removes paid colors, and clears timestamps.

## Notes

- Test the script on a copy of your sheets before using it with live collection data.
- The receipt design is created inside `generateReceipt()` as HTML and converted to PDF.
- The customer area comes from the sheet name, so name each sheet clearly.
