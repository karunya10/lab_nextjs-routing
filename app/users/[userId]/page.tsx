import axios from "axios";

interface User {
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

type UserProps = {
  params: {
    userId: string;
  };
};

async function getUser(id: number): Promise<User> {
  const response = await axios.get(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );
  return response.data;
}

export default async function UserPage({ params }: UserProps) {
  const user = await getUser(Number(params.userId));

  return (
    <main className="p-8">
      <div className="text-3xl font-bold">{user.name}</div>
      <div className="mt-6 text-lg">{user.email}</div>
      <div>{user.phone}</div>
    </main>
  );
}
