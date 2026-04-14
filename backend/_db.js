const users = [
  { id: "u-921", name: "Alex" },
  { id: "u-442", name: "Jordan" },
  { id: "u-103", name: "Taylor" },
  { id: "u-854", name: "Morgan" },
  { id: "u-225", name: "Casey" },
  { id: "u-616", name: "Riley" },
  { id: "u-337", name: "Skyler" },
  { id: "u-788", name: "Quinn" },
  { id: "u-119", name: "Dakota" },
  { id: "u-500", name: "Charlie" }
];

const rooms = [
  { id: "r-alpha", type: "public", name: "Global Lounge" },
  { id: "r-beta", type: "private", name: "Dev Team" },
  { id: "r-gamma", type: "group", name: "Gaming Hub" },
  { id: "r-delta", type: "private", name: "Admin Sync" },
  { id: "r-epsilon", type: "group", name: "Music Lovers" }
];

const roomParticipant = [
  { id: "rp-01", userid: "u-921", roomid: "r-alpha" },
  { id: "rp-02", userid: "u-442", roomid: "r-alpha" },
  { id: "rp-03", userid: "u-103", roomid: "r-beta" },
  { id: "rp-04", userid: "u-854", roomid: "r-beta" },
  { id: "rp-05", userid: "u-225", roomid: "r-gamma" },
  { id: "rp-06", userid: "u-616", roomid: "r-gamma" },
  { id: "rp-07", userid: "u-337", roomid: "r-gamma" },
  { id: "rp-08", userid: "u-788", roomid: "r-delta" },
  { id: "rp-09", userid: "u-119", roomid: "r-epsilon" },
  { id: "rp-10", userid: "u-500", roomid: "r-epsilon" },
  { id: "rp-11", userid: "u-921", roomid: "r-gamma" }
];

const messages = [
  { id: "msg-1001", text: "Has anyone seen the new update?", userid: "u-921", roomid: "r-alpha", createdAt: "2026-03-28T08:15:00Z" },
  { id: "msg-1002", text: "Working on it now.", userid: "u-103", roomid: "r-beta", createdAt: "2026-03-28T08:20:00Z" },
  { id: "msg-1003", text: "The UI looks much cleaner.", userid: "u-442", roomid: "r-alpha", createdAt: "2026-03-28T08:25:00Z" },
  { id: "msg-1004", text: "Who is up for a match later?", userid: "u-225", roomid: "r-gamma", createdAt: "2026-03-28T09:00:00Z" },
  { id: "msg-1005", text: "I can join in 10 mins.", userid: "u-616", roomid: "r-gamma", createdAt: "2026-03-28T09:05:00Z" },
  { id: "msg-1006", text: "Did we finalize the deployment port?", userid: "u-854", roomid: "r-beta", createdAt: "2026-03-28T09:12:00Z" },
  { id: "msg-1007", text: "Yes, it is set to 4000.", userid: "u-103", roomid: "r-beta", createdAt: "2026-03-28T09:15:00Z" },
  { id: "msg-1008", text: "Check out this track I found!", userid: "u-119", roomid: "r-epsilon", createdAt: "2026-03-28T09:30:00Z" },
  { id: "msg-1009", text: "Sounds great, thanks for sharing.", userid: "u-500", roomid: "r-epsilon", createdAt: "2026-03-28T09:45:00Z" },
  { id: "msg-1010", text: "System maintenance scheduled for tonight.", userid: "u-788", roomid: "r-delta", createdAt: "2026-03-28T10:00:00Z" },
  { id: "msg-1011", text: "Count me in for the game.", userid: "u-921", roomid: "r-gamma", createdAt: "2026-03-28T10:05:00Z" },
  { id: "msg-1012", text: "Is the documentation updated?", userid: "u-442", roomid: "r-alpha", createdAt: "2026-03-28T10:10:00Z" }
];


export default {users , rooms , roomParticipant , messages}