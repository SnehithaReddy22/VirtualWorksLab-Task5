
const {useState,useEffect}=React;

function App(){
 const [users,setUsers]=useState([]);

 useEffect(()=>{
  axios.get('http://localhost:5000/users').then(r=>setUsers(r.data));
 },[]);

 const toggle=async(id)=>{
  const r=await axios.put(`http://localhost:5000/users/${id}`);
  setUsers(users.map(u=>u.id===id?r.data:u));
 };

 return (
 <div style={{fontFamily:'Arial',padding:'30px'}}>
  <h1>Team Availability Tracker</h1>
  {users.map(user=>(
   <div key={user.id} style={{display:'flex',justifyContent:'space-between',padding:'15px',margin:'10px 0',border:'1px solid #ccc',borderRadius:'10px'}}>
    <div>
      <b>{user.name}</b><br/>
      {user.role}
    </div>
    <button onClick={()=>toggle(user.id)}
      style={{padding:'10px 20px',border:'none',borderRadius:'20px',color:'white',
      background:user.available?'green':'red'}}>
      {user.available?'Available':'Busy'}
    </button>
   </div>
  ))}
 </div>);
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
