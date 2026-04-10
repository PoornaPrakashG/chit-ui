import { useEffect, useState } from "react";
import api from "../services/api";

function Member() {
  const [groups, setGroups] = useState([]);
  const [members, setMembers] = useState([]);
  const [memberName, setMemberName] = useState("");
  const [mobile, setMobile] = useState("");
  const [groupId, setGroupId] = useState("");

  useEffect(() => api.get("/chit-group").then(r => setGroups(r.data)), []);

  const loadMembers = gid =>
    api.get(`/members/group/${gid}`).then(r => setMembers(r.data));

  const save = () =>
    api.post("/members", { memberName, mobileNumber: mobile, groupId })
       .then(() => loadMembers(groupId));

  return (
    <div className="card">
      <h3>Add Member</h3>
      <input placeholder="Name" onChange={e => setMemberName(e.target.value)} />
      <input placeholder="Mobile" onChange={e => setMobile(e.target.value)} />
      <select onChange={e => { setGroupId(e.target.value); loadMembers(e.target.value); }}>
        <option>Select Group</option>
        {groups.map(g => <option key={g.id} value={g.id}>{g.groupName}</option>)}
      </select>
      <button onClick={save}>Save</button>

      <ul>
        {members.map(m => <li key={m.id}>{m.memberName}</li>)}
      </ul>
    </div>
  );
}

export default Member;