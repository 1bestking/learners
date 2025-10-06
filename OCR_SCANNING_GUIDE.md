# 📸 OCR Grade & Attendance Scanning Feature Guide

## Overview

This feature allows teachers, school admins, and super admins to scan paper grade sheets and attendance records using their phone or device camera, with automatic OCR text recognition and intelligent student name matching.

## Key Features

### ✨ What's New

1. **Camera-based OCR Scanning**
   - Scan grade sheets and attendance records directly from your phone or device camera
   - Upload images from gallery if camera is unavailable
   - Real-time OCR processing with progress indicator
   - Automatic table structure detection

2. **Intelligent Name Matching**
   - Fuzzy matching algorithm matches scanned names to registered students
   - Confidence score display (Green >70%, Yellow 40-70%, Red <40%)
   - Manual verification and correction before importing
   - Handles variations in names and OCR errors

3. **Customizable Grading Schema**
   - Super Admin and School Admin can define custom grading categories
   - Flexible weight distribution (e.g., Quiz 20%, Assignment 30%, Test 50%)
   - Multiple schemas per school (set one as default)
   - Teachers automatically use the default schema

4. **Review & Confirm Interface**
   - Preview scanned image
   - Review all detected data before importing
   - Edit grade values and attendance status
   - Check/uncheck items for selective import

## User Roles & Permissions

### Teacher
- ✅ Scan grade sheets for their subjects
- ✅ Scan attendance records
- ✅ View assigned grading schema
- ❌ Cannot modify grading schema

### School Admin
- ✅ Scan grade sheets and attendance
- ✅ Create and modify grading schemas
- ✅ Set default schema for the school
- ✅ View all submitted grades

### Super Admin
- ✅ All School Admin capabilities
- ✅ Manage schemas across all schools
- ✅ Access to all data system-wide

## How to Use

### Scanning Grade Sheets

1. **Navigate to Grades Section**
   - Teachers: Click "Grades & Academics" in sidebar
   - Admins: Go to Grades Management tab

2. **Click "Scan with Camera"**
   - Button is prominently displayed at the top

3. **Prepare Your Paper**
   - Ensure good lighting
   - Lay paper flat on a surface
   - Make sure all text is readable
   - Headers should be clearly visible

4. **Capture**
   - Use "Capture Photo" for camera
   - Use "Upload from Gallery" for existing images

5. **OCR Processing**
   - Wait for text extraction (progress bar shows status)
   - Takes 5-30 seconds depending on image quality

6. **Review & Confirm**
   - Check name matches (green = good match)
   - Verify grade values
   - Edit any incorrect data
   - Check boxes to confirm items for import

7. **Import**
   - Click "Confirm & Import Grades"
   - Data is saved and admins are notified

### Scanning Attendance Records

Similar to grade sheets, but with status selection:
- Present
- Absent
- Tardy

### Managing Grading Schemas (Admin Only)

1. **Go to Grades Management → Grading Schema Tab**

2. **Create New Schema**
   - Click "New Schema"
   - Name your schema (e.g., "Quarterly System")
   - Add categories:
     - Name (e.g., "Quiz", "Homework", "Midterm")
     - Weight (must total 100%)

3. **Edit Existing Schema**
   - Click "Edit" on any schema
   - Modify categories and weights
   - Save changes

4. **Set Default**
   - Click "Set Default" on your preferred schema
   - Teachers will use this automatically

## Grade Sheet Format Requirements

### Recommended Layout

```
Name          | Quiz | Assignment | Test | Midterm | Final
------------- | ---- | ---------- | ---- | ------- | -----
John Smith    | 85   | 90         | 88   | 92      | 95
Maria Garcia  | 78   | 85         | 80   | 88      | 90
David Chen    | 92   | 88         | 95   | 90      | 93
```

### Tips for Best Results

1. **Headers**
   - First column MUST be "Name" or contain student names
   - Other columns can be any grade category

2. **Formatting**
   - Use clear, printed text (not handwritten)
   - Adequate spacing between columns (at least 2 spaces or tabs)
   - Consistent alignment

3. **Values**
   - Grades should be numbers (0-100)
   - Use "" or "N/A" for missing values

4. **Names**
   - Use full names as registered in system
   - Consistency improves matching accuracy

## Attendance Sheet Format

```
Name          | Status
------------- | -------
John Smith    | Present
Maria Garcia  | Absent
David Chen    | Present
Emma Wilson   | Tardy
```

Status values:
- Present, P
- Absent, A
- Tardy, T, Late

## Data Storage

- Grading schemas: Stored in browser's localStorage per school
- Submitted grades: Stored in localStorage (in production, would use API)
- Scanned images: Temporarily stored during session, not persisted

## Troubleshooting

### Poor OCR Results
- **Solution**: Ensure better lighting, higher resolution image, clear text

### Names Not Matching
- **Solution**: Manually select correct student from dropdown (future feature)
- Check if student is registered in system

### Camera Not Working
- **Solution**: Use "Upload from Gallery" option
- Check browser camera permissions

### Weights Don't Total 100%
- **Solution**: Adjust category weights until they sum to 1.0 (100%)

## Technical Details

### Dependencies
- **tesseract.js**: Browser-based OCR engine
- **fuse.js**: Fuzzy string matching library

### Browser Compatibility
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (iOS 11+)
- Opera: ✅ Full support

### Performance
- OCR processing: 5-30 seconds per image
- Name matching: < 1 second
- Works offline after initial load

## Future Enhancements

- [ ] Batch scanning (multiple pages)
- [ ] Manual student selection dropdown
- [ ] CSV import/export
- [ ] Historical scan library
- [ ] Template generator for standardized sheets
- [ ] Multi-language OCR support
- [ ] Handwriting recognition
- [ ] Auto-rotation and skew correction

## Support

For issues or feature requests, contact your system administrator.

---

**Version**: 1.0  
**Last Updated**: 2025-10-03
