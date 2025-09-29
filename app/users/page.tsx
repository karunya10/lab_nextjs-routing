import axios from "axios";
import React from "react";
import Link from "next/link";

interface Users {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

async function UserData() {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/users"
  );
  const users: Users[] = response.data;
  return (
    <main>
      {users.map((user) => {
        return (
          <div key={user.id} className="p-4 border rounded-lg shadow-sm mb-5">
            <Link href={`/users/${user.id}`}>
              <div>{user.name}</div>
            </Link>

            <div>{user.username}</div>
            <div>Address:</div>
            <div>
              {user.address.street},{user.address.city}
            </div>
            <div>{user.company.name}</div>
          </div>
        );
      })}
    </main>
  );
}

export default UserData;
