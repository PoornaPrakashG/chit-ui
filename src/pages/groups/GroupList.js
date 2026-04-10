import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

/* MUI */
import {
  Box,
  Button,
  TextField,
  Stack
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import DashboardIcon from "@mui/icons-material/Dashboard";

function GroupList() {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = () => {
    api.get("/chit-group").then(res => setRows(res.data));
  };

  const deleteGroup = (id) => {
    if (window.confirm("Are you sure you want to delete this group?")) {
      api.delete(`/chit-group/${id}`).then(loadGroups);
    }
  };

  const filteredRows = rows.filter(r =>
    r.groupName?.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { field: "groupName", headerName: "Group Name", flex: 1 },

    {
      field: "chitAmount",
      headerName: "Chit Amount",
      flex: 1,
      renderCell: (params) => `₹ ${params.row.chitAmount}`,
    },

    { field: "startDate", headerName: "Start Date", flex: 1 },
    { field: "totalMembers", headerName: "Total Members", flex: 1 },

    {
      field: "actions",
      headerName: "Action",
      sortable: false,
      width: 260,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={() => navigate(`/groups/edit/${params.row.id}`)}
          >
            Edit
          </Button>

          <Button
            size="small"
            variant="outlined"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => deleteGroup(params.row.id)}
          >
            Delete
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <Box sx={{ width: "100%", p: 2 }}>

      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 2,
          p: 2,
          borderRadius: 1,
          color: "#fff",
          background: "linear-gradient(90deg,#ff9800,#ffc107)",
        }}
      >
        <h3 style={{ margin: 0 }}>Chit Groups</h3>

        {/* RIGHT SIDE ACTIONS */}
        <Box sx={{ ml: "auto", display: "flex", gap: 1 }}>
          <Button
            variant="contained"
            startIcon={<DashboardIcon />}
            sx={{ backgroundColor: "#333" }}
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </Button>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{ backgroundColor: "#000" }}
            onClick={() => navigate("/groups/add")}
          >
            Add Group
          </Button>
        </Box>
      </Box>

      {/* SEARCH */}
      <Box sx={{ mb: 2, maxWidth: 300 }}>
        <TextField
          fullWidth
          size="small"
          label="Search Group"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Box>

      {/* GRID */}
      <Box sx={{ height: 520, width: "100%" }}>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          getRowId={(row) => row.id}
          pageSize={5}
          rowsPerPageOptions={[5, 10, 20]}

          /* ✅ IMPORTANT FIX */
          disableRowSelectionOnClick
          disableColumnMenu
        />
      </Box>
    </Box>
  );
}

export default GroupList;
