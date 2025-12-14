
import { use, useEffect, useState } from 'react';
import './User.css';
import { useFetcher, useNavigate } from 'react-router-dom';

interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    website: string;
}


const UserPages: React.FC = () => {
    const [user, setUser] = useState<User[]>([]);
    const [loding, setLoding] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();
    const handleUsesrClick = (userid: number) => {
        navigate(`/user/${userid}`);
    };    

    useEffect(() => {
        fetchUser();
    }, []);

const fetchUser = async () => {
    try {
        setLoding(true);
        setError(null);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
            throw new Error('Failed to fetch users');
        }

        const data = await response.json();
        console.log(data);
        setUser(data);
        
    }
    catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
    }
};

    return (
      
        <div>
              {user.map((user) => (
                <div key={user.id} className='User' onClick={() =>  handleUsesrClick(user.id)}>
                <p>Hello</p>    
                <p>id:{user.id}</p>
                <p>name: {user.name} </p>
                <p>email: {user.email}</p>
                <p>เบอร์โทร:{user.phone}</p>
                <p>website: {user.website}</p>
            </div>
            
              ))}
       </div>
    );
};

export default UserPages;


//การเรียกใช้ฟังก์ชัน ประกาศตัวแปร api