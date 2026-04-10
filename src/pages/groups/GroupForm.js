import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function GroupForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [group, setGroup] = useState({
    groupName: "",
    chitAmount: "",
    startDate: "",
    totalMembers: "",
    status: "ACTIVE",
    endDate: ""
  });

  useEffect(() => {
    if (id) {
      api.get("/chit-group").then(res => {
        const g = res.data.find(x => x.id === Number(id));
        if (g) {
          setGroup({
            ...g,
            endDate: g.endDate || ""
          });
        }
      });
    }
  }, [id]);

  const save = () => {
    // ✅ Existing rule: End Date mandatory when CLOSED
    if (group.status === "CLOSED" && !group.endDate) {
      alert("End Date is mandatory when status is CLOSED");
      return;
    }

    const call = id
      ? api.put(`/chit-group/${id}`, group)
      : api.post("/chit-group", group);

    call.then(() => navigate("/groups"));
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <div className="card shadow p-4">
        <h4>{id ? "Edit Group" : "Add Group"}</h4>

        <input
          className="form-control mb-2"
          placeholder="Group Name"
          value={group.groupName}
          onChange={e => setGroup({ ...group, groupName: e.target.value })}
        />

        <input
          className="form-control mb-2"
          type="number"
          placeholder="Chit Amount"
          value={group.chitAmount}
          onChange={e => setGroup({ ...group, chitAmount: e.target.value })}
        />

        <input
          className="form-control mb-2"
          type="date"
          value={group.startDate}
          onChange={e => setGroup({ ...group, startDate: e.target.value })}
        />

        {/* ✅ MODIFIED: clear endDate when not CLOSED */}
        <select
          className="form-control mb-2"
          value={group.status}
          onChange={e => {
            const newStatus = e.target.value;

            setGroup({
              ...group,
              status: newStatus,
              endDate: newStatus === "CLOSED" ? group.endDate : ""
            });
          }}
        >
          <option value="ACTIVE">Active</option>
          <option value="DEACTIVATED">Deactivated</option>
          <option value="CLOSED">Closed</option>
        </select>

        {/* ✅ Existing logic: show only when CLOSED */}
        {group.status === "CLOSED" && (
          <input
            className="form-control mb-2"
            type="date"
            value={group.endDate}
            onChange={e => setGroup({ ...group, endDate: e.target.value })}
          />
        )}

        <input
          className="form-control mb-3"
          type="number"
          placeholder="Total Members"
          value={group.totalMembers}
          onChange={e => setGroup({ ...group, totalMembers: e.target.value })}
        />

        <div className="d-flex justify-content-between">
          <button
            className="btn btn-secondary"
            onClick={() => navigate("/groups")}
          >
            ← Back
          </button>
          <button className="btn btn-success" onClick={save}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default GroupForm;