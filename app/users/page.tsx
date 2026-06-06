export interface IUser {
  id: string;
  name: string;
  username: string;
  email: string;
}

const Users = async () => {
  const usersResponse = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    { cache: "no-store" }, // con esto le decimos a next que no guarde en cache esta peticion y que siempre traiga los datos actualizados
  );

  const usersResponseTwo = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    { next: { revalidate: 60 } }, // cada 60 segundos se corre un job y se vuelve a pedir la data
  );

  const users: IUser[] = await usersResponse.json();
  console.log(users);
  return (
    <div>
      Users
      <ul>
        {users.map((user: IUser) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
