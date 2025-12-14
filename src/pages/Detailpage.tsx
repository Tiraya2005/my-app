import { use, useEffect, useState } from 'react';
import './User.css';
import { useFetcher, useNavigate, useParams } from 'react-router-dom';

interface User {
    id:number;
    name:string;
    username: string;
    email: string;
    address: {
      street: string,
      suite: string;
      city: string;
      zipcode: string;
      geo: {
        lat: string;
        lng: string;
      }
    },
    phone: string;
    website: string;
    company: {
      name: string;
      catchPhrase: string;
      bs: string;
    }
  }
  const UserPages: React.FC = () => {
    const { id } = useParams<{id: string}>();
    const navigate = useNavigate();

    const [user, setUser] = useState<User | null>(null);
    const [loding, setLoding] = useState(true);
    const [error, setError] = useState<string | null>(null);
    

    useEffect(() => {
        fetchUser();
    }, [id]);

const fetchUser = async () => {
    try {
        setLoding(true);
        setError(null);
        const response = await fetch('https://jsonplaceholder.typicode.com/users/'+id);

        if (!response.ok) {
            throw new Error('User not found');
        }

        const data = await response.json();
        console.log(data);
        setUser(data);
        
    }
    catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
    }
    finally {
        setLoding(false);
    }   
};
    return (
        <div> 
                <div  className='User'>
                <p>Hello</p>    
                <p>Id:{user?.id}</p>
                <p>Name: {user?.name} </p>
                <p>Email: {user?.email}</p>
                <p>เบอร์โทร:{user?.phone}</p>
                <p>Website: {user?.website}</p>
            </div>
       </div>
    );
};



export default UserPages;