package com.bcbsma.Utilities;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

import org.apache.poi.hssf.util.HSSFColor;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;

/***
 * 
 * @author ngadar01
 *
 * @param <AccountBean>
 */
public class ExcelUtils {
	// private XSSFSheet workSheet;
	// private XSSFWorkbook workBook;

	static Workbook workBook;
	static Sheet workSheet;

	private static String path;

	/***
	 * 
	 * @param path
	 * @param sheetName
	 */
	public ExcelUtils(String path, String sheetName) {

		this.path = path;

		try {
			// Open the Excel file
			// FileInputStream ExcelFile = new FileInputStream(path);
			// Access the required test data sheet

			FileInputStream file = new FileInputStream(new File(path));
			workBook = WorkbookFactory.create(file);
			workSheet = workBook.getSheet(sheetName);
		} catch (Exception e) {
			e.printStackTrace();
			throw new RuntimeException(e);

		}

	}

	/***
	 * 
	 * @param sheetName
	 * @return
	 */

	public static int getRowCount(String sheetName) {

		int index = workBook.getSheetIndex(sheetName);

		if (index == -1)

			return 0;

		else {

			workSheet = workBook.getSheetAt(index);

			int number = workSheet.getLastRowNum() + 1;

			return number;

		}

	}

	/***
	 * 
	 * @param rowNum
	 * @param colNum
	 * @return
	 */
	public static String getCellData(int rowNum, int colNum) {

		Cell cell;
		String cellData = "";
		try {

			cell = workSheet.getRow(rowNum).getCell(colNum);

			if (cell != null) {
				cellData = cell.toString();
			}
			return cellData;

		} catch (Exception e) {

			e.printStackTrace();

			return "";

		}

	}

	/***
	 * 
	 * @return
	 */
	public static String[][] getDataArray() {

		String[][] data = new String[rowCount()][columnCount()];

		for (int i = 1; i < rowCount(); i++) {

			for (int j = 0; j < columnCount(); j++) {

				String value = getCellData(i, j);

				data[i][j] = value;

			}

		}

		return data;

	}

	/***
	 * 
	 * @throws Exception
	 */
	/*
	 * public static void SetExcelCaseNo() throws Exception {
	 * 
	 * String[][] data = MedHOKProperties.getcasenumberandsno();
	 * 
	 * 
	 * for (int i = 0; i < data.length; i++) { for(int j=1;j<rowCount();j++) {
	 * 
	 * 
	 * if(data[i][0].equals(getCellData(j, 34)))
	 * 
	 * { setCellData(data[i][1], j, 13);
	 * 
	 * }
	 * 
	 * 
	 * }}
	 * 
	 * 
	 * 
	 * }
	 * 
	 *//***
		 * 
		 * @return
		 */
	public static List<Map<String, String>> getDataList() {

		// get all columns

		List<String> columns = getColumnsNames();

		// this will be returned

		List<Map<String, String>> data = new ArrayList<Map<String, String>>();

		for (int i = 1; i < rowCount(); i++) {

			// get each row

			Row row = workSheet.getRow(i);

			// create map of the row using the column and value

			// column map key, cell value --> map bvalue

			Map<String, String> rowMap = new HashMap<String, String>();
			for (Cell cell : row) {
				int columnIndex = cell.getColumnIndex();
				rowMap.put(columns.get(columnIndex), cell.toString());
			}
			data.add(rowMap);
		}
		return data;

	}

	/***
	 * 
	 * @return
	 */
	public static List<String> getColumnsNames() {
		List<String> columns = new ArrayList<String>();
		Row row = workSheet.getRow(0);
		for (Cell cell : row) {
			columns.add(cell.toString());
		}
		return columns;

	}

	/***
	 * 
	 * @param value
	 * @param rowNum
	 * @param colNum
	 */
	public static void setCellData(String value, int rowNum, int colNum) {
		Cell cell;
		Row row;

		try {
			row = workSheet.getRow(rowNum);
			if (row == null) {
				row = workSheet.createRow(rowNum);
			}
			cell = row.getCell(colNum);

			if (cell == null) {
				cell = row.createCell(colNum);
				cell.setCellValue(value);
			} else {
				cell.setCellValue(value);
			}
			FileOutputStream fileOut = new FileOutputStream(path);
			workBook.write(fileOut);
			fileOut.close();
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	/***
	 * 
	 * @param rowNum
	 * @param colNum
	 * @return
	 */
	public static Cell getCell(int rowNum, int colNum) {
		Cell cell;
		Row row;
		try {
			row = workSheet.getRow(rowNum);

			if (row == null) {

				row = workSheet.createRow(rowNum);
				cell = row.createCell(colNum);

				return cell;
			}

			cell = row.getCell(colNum);
			return cell;
		} catch (Exception e) {
			e.printStackTrace();
			throw new RuntimeException(e);
		}

	}

	/***
	 * 
	 * @param value
	 * @param columnName
	 * @param row
	 */
	public static void setCellData(String value, String columnName, int row) {
		int column = getColumnsNames().indexOf(columnName);
		setCellData(value, row, column);
	}

	/***
	 * 
	 * @return
	 */
	public static int columnCount() {
		return workSheet.getRow(0).getLastCellNum();

	}

	/***
	 * 
	 * @return
	 */

	public static int rowCount() {
		return workSheet.getPhysicalNumberOfRows();

	}

	/***
	 * 
	 * @return
	 */
	public static CellStyle getCellStyle() {
		CellStyle cellStyle = workBook.createCellStyle();
		cellStyle.setDataFormat(workBook.getCreationHelper().createDataFormat().getFormat("###,###"));
		Font font = workBook.createFont();
		font.setColor(HSSFColor.HSSFColorPredefined.GREEN.getIndex());
		cellStyle.setFont(font);
		return cellStyle;

	}

	/***
	 * 
	 * @return
	 */
	public static int getRandomNumber() {
		int x = (int) Math.random();

		return x;
	}

	/***
	 * 
	 * @return
	 */
	private int getIndexBlankRow() {
		int numOfRows = workSheet.getLastRowNum() + 1;
		for (int row = 1; row < numOfRows; row++) {
			Cell cell = this.getCell(row, 0);
			cell.setCellType(CellType.STRING);
			if (cell == null || cell.getStringCellValue() == null || cell.getStringCellValue().equals("")) {
				return row;
			}
		}
		return numOfRows;
	}

	/***
	 * 
	 * @param accountShortName
	 * @return
	 */
	private int getAccountRowIndex(String accountShortName) {
		int numOfRows = workSheet.getLastRowNum();
		for (int row = 2; row < numOfRows + 1; row++) {
			Cell cell = workSheet.getRow(row).getCell(3);
			// System.out.println(cell.getStringCellValue());
			if (cell.getStringCellValue().equalsIgnoreCase(accountShortName)) {
				return row;
			}
		}
		throw new RuntimeException("Error during getting index of account " + accountShortName);
	}

	/***
	 * 
	 * @param low
	 * @param high
	 * @return
	 */
	public static int getRundomNumInRange(int low, int high) {
		Random random = new Random();
		return random.nextInt(high - low) + low;
	}

	/***
	 * 
	 * @return
	 */
	public CellStyle getStyle() {
		CellStyle style = workBook.createCellStyle();
		style.setWrapText(true);
		style.setBorderBottom(BorderStyle.THIN);
		style.setBorderTop(BorderStyle.THIN);
		style.setBorderLeft(BorderStyle.THIN);
		style.setBorderRight(BorderStyle.THIN);
		style.setAlignment(HorizontalAlignment.CENTER);
		return style;
	}

	

	/***
	 * 
	 * @return
	 */
	public static String currentdate() {
		SimpleDateFormat formatter = new SimpleDateFormat("MM/dd/yyyy");
		Date dt = new Date();
		Calendar c = Calendar.getInstance();
		c.setTime(dt);
		c.add(Calendar.DATE, 0);
		dt = c.getTime();

		return (formatter.format(dt));
	}
	}

	

