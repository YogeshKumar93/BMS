import React from "react";
import {
  Box,
  TextField,
  MenuItem,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  TablePagination,
  CircularProgress,
  Button,
} from "@mui/material";

const CommonTable = ({
  columns = [],
  rows = [],
  loading = false,

  // Filter Config
  filtersConfig = {},

  // Current filter state
  filters = {},
  onFiltersChange = () => {},

  // Pagination
  serverPagination = false,
  page = 0,
  rowsPerPage = 10,
  totalCount = 0,
  onPageChange = () => {},
  onRowsPerPageChange = () => {},

  // Action buttons
  actions,
}) => {
  const handleFilterChange = (key, value) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <Paper elevation={3} sx={{ p: 2 }}>

      {/* -------------------- FILTER BAR -------------------- */}
      {filtersConfig && (
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          {/* Search Field */}
          {filtersConfig.search && (
            <TextField
              label="Search"
              size="small"
              value={filters.search || ""}
              onChange={(e) => handleFilterChange("search", e.target.value)}
            />
          )}

          {/* Dropdown Filters */}
          {filtersConfig.selectFields?.map((field) => (
            <TextField
              key={field.name}
              select
              label={field.label}
              size="small"
              value={filters[field.name] || ""}
              sx={{ minWidth: 150 }}
              onChange={(e) => handleFilterChange(field.name, e.target.value)}
            >
              <MenuItem value="">All</MenuItem>
              {field.options.map((opt) => (
                <MenuItem key={opt} value={opt}>
                  {opt}
                </MenuItem>
              ))}
            </TextField>
          ))}

          {/* Date Range Filters */}
          {filtersConfig.dateRange && (
            <>
              <TextField
                type="date"
                label="From"
                size="small"
                InputLabelProps={{ shrink: true }}
                value={filters.from || ""}
                onChange={(e) => handleFilterChange("from", e.target.value)}
              />
              <TextField
                type="date"
                label="To"
                size="small"
                InputLabelProps={{ shrink: true }}
                value={filters.to || ""}
                onChange={(e) => handleFilterChange("to", e.target.value)}
              />
            </>
          )}

          {/* Reset Button */}
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => onFiltersChange({})}
          >
            Reset
          </Button>
        </Box>
      )}

      {/* -------------------- TABLE -------------------- */}

      <TableContainer sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((col, idx) => (
                <TableCell key={idx} sx={{ fontWeight: 600 }}>
                  {col.headerName}
                </TableCell>
              ))}
              {actions && <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>}
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={columns.length + 1} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length + 1} align="center">
                  No Data Found
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row, idx) => (
                <TableRow key={idx} hover>
                  {columns.map((col, i) => (
                    <TableCell key={i}>
                      {col.render ? col.render(row[col.field], row) : row[col.field]}
                    </TableCell>
                  ))}

                  {/* Action Buttons */}
                  {actions && <TableCell>{actions(row)}</TableCell>}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* -------------------- PAGINATION -------------------- */}

      {serverPagination && (
        <TablePagination
          component="div"
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
          count={totalCount}
        />
      )}

    </Paper>
  );
};

export default CommonTable;
