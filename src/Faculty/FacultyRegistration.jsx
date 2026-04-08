export default function FacultyRegistration() {
    
    const [formData, setFormData] = useState({
        name:"",
        department:"",
        designation:"",
        email:"",
        password:"",
        role:""
    })
    const formHandler =(e) =>{
        e.preventDefault();
        // Perform form submission logic here, such as sending data to the server
        console.log(formData);
    };
        return (
         
        
       <>
            <form onSubmit={formhandler}>
              <label htmlFor="name">Name:</label>
              <input type="text" id="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              <br></br>
              <label htmlFor="department">Department:</label>
              <input type="text" id="department" value={formData.department} onChange={(e) => setFormData({...formData,department: e.target.value})} />
                <br></br>
                <label htmlFor="designation">Designation:</label>
                <input type="text" id="designation" value={formData.designation} onChange={(e) => setFormData({...formData,designation:e.target.value})}/>
                <br></br>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" value={formData.email} onChange={(e) => setFormData({...formData,email:e.target.value})} />
                <br></br>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" value={formData.password} onChange={(e) => setFormData({...formData, email:e.target.value})} />
                <br></br>
                <label htmlFor="role">Role:</label>
                <input type="text" id="role" value={formData.role} onChange={(e) => setFormData({...formData,role:e.target.value})}/>
                <br></br>
                <button type="submit">Register</button>
            </form>
       \</>
    );
}